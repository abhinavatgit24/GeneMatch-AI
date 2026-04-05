// variantParser.js
// Parses uploaded CSV or VCF files into normalized variant objects
// Supports: .csv (simple), .vcf (standard format), demo JSON

const REQUIRED_CSV_FIELDS = ['variantid', 'gene'];

/**
 * Normalize a raw variant object into standard internal format
 */
function normalizeVariant(raw) {
  return {
    variantId: (raw.variantId || raw.variantid || raw.VariantID || raw['Variant ID'] || '').toString().trim(),
    gene: (raw.gene || raw.Gene || raw.GENE || '').toString().trim().toUpperCase(),
    chromosome: (raw.chromosome || raw.chrom || raw.CHROM || raw.Chromosome || '').toString().trim(),
    position: parseInt(raw.position || raw.pos || raw.POS || raw.Position || 0),
    present: parsePresent(raw.present || raw.Present || raw.genotype || raw.Genotype || raw.status || '1'),
    mutationType: (raw.mutationType || raw.mutation_type || raw.MutationType || 'SNP').toString().trim()
  };
}

/**
 * Parse various representations of "variant is present"
 */
function parsePresent(value) {
  if (typeof value === 'boolean') return value;
  const str = value.toString().trim().toLowerCase();
  return ['1', 'true', 'yes', 'present', 'het', 'hom', 'heterozygous', 'homozygous'].includes(str);
}

/**
 * Parse CSV text into variant array
 * Handles comma-separated files with header row
 */
function parseCSV(text) {
  const lines = text.trim().split('\n').filter(l => l.trim());
  if (lines.length < 2) throw new Error('CSV must have a header row and at least one data row');

  const headers = lines[0].split(',').map(h => h.trim().replace(/['"]/g, '').toLowerCase());

  // Validate required fields exist
  const missingFields = REQUIRED_CSV_FIELDS.filter(f => !headers.includes(f));
  if (missingFields.length > 0) {
    throw new Error(`CSV missing required columns: ${missingFields.join(', ')}. Required: variantid, gene`);
  }

  const variants = [];
  const errors = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Handle quoted CSV fields
    const values = parseCSVLine(line);
    if (values.length !== headers.length) {
      errors.push(`Row ${i + 1}: column count mismatch (expected ${headers.length}, got ${values.length})`);
      continue;
    }

    const raw = {};
    headers.forEach((header, idx) => { raw[header] = values[idx]; });

    const variant = normalizeVariant(raw);
    if (!variant.variantId || !variant.gene) {
      errors.push(`Row ${i + 1}: missing variantId or gene`);
      continue;
    }

    variants.push(variant);
  }

  if (variants.length === 0) throw new Error('No valid variants found in CSV file');

  return { variants, errors, format: 'csv', totalRows: lines.length - 1 };
}

/**
 * Parse a single CSV line respecting quoted fields
 */
function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

/**
 * Parse simplified VCF text (standard genomics format)
 * Extracts CHROM, POS, ID, REF, ALT, INFO fields
 */
function parseVCF(text) {
  const lines = text.trim().split('\n');
  const variants = [];
  const errors = [];
  let headerParsed = false;
  let columnHeaders = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // Skip meta-information lines
    if (line.startsWith('##')) continue;

    // Parse column header line
    if (line.startsWith('#CHROM')) {
      columnHeaders = line.replace('#', '').split('\t').map(h => h.toLowerCase());
      headerParsed = true;
      continue;
    }

    if (!headerParsed) {
      errors.push(`Line ${i + 1}: VCF header (#CHROM line) not found before data`);
      continue;
    }

    const fields = line.split('\t');
    if (fields.length < 5) {
      errors.push(`Line ${i + 1}: insufficient VCF fields`);
      continue;
    }

    const chrom = fields[0].replace('chr', '');
    const pos = parseInt(fields[1]);
    const id = fields[2] !== '.' ? fields[2] : `${chrom}:${pos}`;
    const ref = fields[3];
    const alt = fields[4];

    // Try to extract gene from INFO field (GENEINFO or ANN annotations)
    let gene = '';
    if (fields[7]) {
      const infoMatch = fields[7].match(/GENEINFO=([^;:]+)/i) ||
                        fields[7].match(/GENE=([^;]+)/i) ||
                        fields[7].match(/ANN=[^|]*\|[^|]*\|[^|]*\|([^|]+)/i);
      if (infoMatch) gene = infoMatch[1].toUpperCase();
    }

    // Determine presence from genotype (GT field in FORMAT/SAMPLE columns)
    let present = alt !== '.' && alt !== ref;
    if (fields.length > 9) {
      const gtIndex = columnHeaders.indexOf('format') !== -1
        ? fields[8].split(':').indexOf('GT')
        : 0;
      if (gtIndex !== -1 && fields[9]) {
        const gt = fields[9].split(':')[gtIndex];
        present = gt !== '0/0' && gt !== '0|0' && gt !== './.';
      }
    }

    variants.push(normalizeVariant({
      variantId: id,
      gene,
      chromosome: chrom,
      position: pos,
      present,
      mutationType: alt.length !== ref.length ? 'INDEL' : 'SNV'
    }));
  }

  if (variants.length === 0) throw new Error('No variants found in VCF file. Ensure file has #CHROM header and data rows.');

  return { variants, errors, format: 'vcf', totalRows: variants.length };
}

/**
 * Main entry point — detect format and parse accordingly
 */
function parseVariantFile(buffer, originalFilename) {
  const text = buffer.toString('utf-8');
  const filename = originalFilename.toLowerCase();

  if (filename.endsWith('.vcf')) {
    return parseVCF(text);
  } else if (filename.endsWith('.csv')) {
    return parseCSV(text);
  } else {
    // Try to auto-detect by content
    if (text.includes('#CHROM') || text.startsWith('##fileformat=VCF')) {
      return parseVCF(text);
    } else {
      return parseCSV(text);
    }
  }
}

/**
 * Generate demo variant datasets for testing
 */
function getDemoProfile(profileName) {
  const profiles = {
    'carrier-couple': {
      parentA: {
        variants: [
          { variantId: 'rs334', gene: 'HBB', chromosome: '11', position: 5246696, present: true, mutationType: 'SNV' },
          { variantId: 'rs113993960', gene: 'CFTR', chromosome: '7', position: 117548628, present: false, mutationType: 'DEL' },
          { variantId: 'rs5030858', gene: 'PAH', chromosome: '12', position: 102844056, present: false, mutationType: 'SNV' },
          { variantId: 'rs80338900', gene: 'HEXA', chromosome: '15', position: 72638466, present: false, mutationType: 'SNV' },
          { variantId: 'rs76763715', gene: 'GBA', chromosome: '1', position: 155205634, present: false, mutationType: 'SNV' },
        ],
        label: 'Carrier Couple - Parent A'
      },
      parentB: {
        variants: [
          { variantId: 'rs334', gene: 'HBB', chromosome: '11', position: 5246696, present: true, mutationType: 'SNV' },
          { variantId: 'rs113993960', gene: 'CFTR', chromosome: '7', position: 117548628, present: true, mutationType: 'DEL' },
          { variantId: 'rs5030858', gene: 'PAH', chromosome: '12', position: 102844056, present: false, mutationType: 'SNV' },
          { variantId: 'rs80338900', gene: 'HEXA', chromosome: '15', position: 72638466, present: false, mutationType: 'SNV' },
          { variantId: 'rs76763715', gene: 'GBA', chromosome: '1', position: 155205634, present: false, mutationType: 'SNV' },
        ],
        label: 'Carrier Couple - Parent B'
      }
    },
    'low-risk': {
      parentA: {
        variants: [
          { variantId: 'rs334', gene: 'HBB', chromosome: '11', position: 5246696, present: false, mutationType: 'SNV' },
          { variantId: 'rs113993960', gene: 'CFTR', chromosome: '7', position: 117548628, present: false, mutationType: 'DEL' },
          { variantId: 'rs5030858', gene: 'PAH', chromosome: '12', position: 102844056, present: true, mutationType: 'SNV' },
          { variantId: 'rs80338900', gene: 'HEXA', chromosome: '15', position: 72638466, present: false, mutationType: 'SNV' },
        ],
        label: 'Low Risk - Parent A'
      },
      parentB: {
        variants: [
          { variantId: 'rs334', gene: 'HBB', chromosome: '11', position: 5246696, present: false, mutationType: 'SNV' },
          { variantId: 'rs113993960', gene: 'CFTR', chromosome: '7', position: 117548628, present: false, mutationType: 'DEL' },
          { variantId: 'rs5030858', gene: 'PAH', chromosome: '12', position: 102844056, present: false, mutationType: 'SNV' },
          { variantId: 'rs80338900', gene: 'HEXA', chromosome: '15', position: 72638466, present: false, mutationType: 'SNV' },
        ],
        label: 'Low Risk - Parent B'
      }
    },
    'high-risk': {
      parentA: {
        variants: [
          { variantId: 'rs334', gene: 'HBB', chromosome: '11', position: 5246696, present: true, mutationType: 'SNV' },
          { variantId: 'rs113993960', gene: 'CFTR', chromosome: '7', position: 117548628, present: true, mutationType: 'DEL' },
          { variantId: 'rs80338900', gene: 'HEXA', chromosome: '15', position: 72638466, present: true, mutationType: 'SNV' },
          { variantId: 'rs33971440', gene: 'HBB', chromosome: '11', position: 5246726, present: true, mutationType: 'SNV' },
          { variantId: 'rs80356408', gene: 'SMN1', chromosome: '5', position: 70247773, present: true, mutationType: 'DEL' },
        ],
        label: 'High Risk - Parent A'
      },
      parentB: {
        variants: [
          { variantId: 'rs334', gene: 'HBB', chromosome: '11', position: 5246696, present: true, mutationType: 'SNV' },
          { variantId: 'rs113993960', gene: 'CFTR', chromosome: '7', position: 117548628, present: true, mutationType: 'DEL' },
          { variantId: 'rs80338900', gene: 'HEXA', chromosome: '15', position: 72638466, present: true, mutationType: 'SNV' },
          { variantId: 'rs33971440', gene: 'HBB', chromosome: '11', position: 5246726, present: true, mutationType: 'SNV' },
          { variantId: 'rs80356408', gene: 'SMN1', chromosome: '5', position: 70247773, present: true, mutationType: 'DEL' },
        ],
        label: 'High Risk - Parent B'
      }
    }
  };

  return profiles[profileName] || profiles['carrier-couple'];
}

module.exports = { parseVariantFile, getDemoProfile, normalizeVariant };
