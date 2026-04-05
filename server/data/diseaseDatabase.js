// GeneMatch Disease Database
// Maps genetic variants to inherited diseases with Mendelian inheritance patterns
// Educational use only - not clinically validated

const DISEASE_DATABASE = [
  {
    id: "sickle-cell",
    name: "Sickle Cell Anemia",
    gene: "HBB",
    variantId: "rs334",
    chromosome: "11",
    inheritance: "autosomal_recessive",
    severity: "high",
    description: "Affects red blood cell shape, causing chronic pain and organ damage.",
    affectedFrequency: "1 in 365 African American births",
    carrierFrequency: "1 in 13 African Americans",
    symptoms: ["Chronic pain", "Anemia", "Organ damage", "Increased infection risk"],
    management: "Regular monitoring, hydroxyurea therapy, bone marrow transplant in severe cases"
  },
  {
    id: "cystic-fibrosis",
    name: "Cystic Fibrosis",
    gene: "CFTR",
    variantId: "rs113993960",
    chromosome: "7",
    inheritance: "autosomal_recessive",
    severity: "high",
    description: "Causes thick mucus buildup in lungs and digestive system.",
    affectedFrequency: "1 in 3,500 Caucasian births",
    carrierFrequency: "1 in 25 Caucasians",
    symptoms: ["Lung infections", "Digestive issues", "Infertility in males", "Growth problems"],
    management: "Chest physiotherapy, CFTR modulators (Trikafta), enzyme replacement"
  },
  {
    id: "tay-sachs",
    name: "Tay-Sachs Disease",
    gene: "HEXA",
    variantId: "rs80338900",
    chromosome: "15",
    inheritance: "autosomal_recessive",
    severity: "critical",
    description: "Destroys nerve cells in the brain and spinal cord. Fatal in early childhood.",
    affectedFrequency: "1 in 3,600 Ashkenazi Jewish births",
    carrierFrequency: "1 in 30 Ashkenazi Jews",
    symptoms: ["Progressive neurological decline", "Muscle weakness", "Blindness", "Seizures"],
    management: "No cure — supportive care only. Fatal typically by age 4-5."
  },
  {
    id: "pku",
    name: "Phenylketonuria (PKU)",
    gene: "PAH",
    variantId: "rs5030858",
    chromosome: "12",
    inheritance: "autosomal_recessive",
    severity: "moderate",
    description: "Inability to metabolize phenylalanine, leading to intellectual disability if untreated.",
    affectedFrequency: "1 in 10,000-15,000 births",
    carrierFrequency: "1 in 50 general population",
    symptoms: ["Intellectual disability (if untreated)", "Behavioral problems", "Seizures", "Skin rashes"],
    management: "Phenylalanine-restricted diet from birth. Excellent outcomes with early treatment."
  },
  {
    id: "beta-thalassemia",
    name: "Beta-Thalassemia",
    gene: "HBB",
    variantId: "rs33971440",
    chromosome: "11",
    inheritance: "autosomal_recessive",
    severity: "high",
    description: "Reduced or absent beta-globin production causing severe anemia.",
    affectedFrequency: "1 in 100,000 general population",
    carrierFrequency: "1 in 20 Mediterranean/South Asian populations",
    symptoms: ["Severe anemia", "Bone deformities", "Growth retardation", "Organ enlargement"],
    management: "Regular blood transfusions, iron chelation, bone marrow transplant"
  },
  {
    id: "sma",
    name: "Spinal Muscular Atrophy (SMA)",
    gene: "SMN1",
    variantId: "rs80356408",
    chromosome: "5",
    inheritance: "autosomal_recessive",
    severity: "critical",
    description: "Progressive muscle-wasting disease affecting motor neurons.",
    affectedFrequency: "1 in 6,000-10,000 births",
    carrierFrequency: "1 in 40-60 general population",
    symptoms: ["Progressive muscle weakness", "Breathing difficulties", "Loss of mobility"],
    management: "Nusinersen (Spinraza), onasemnogene abeparvovec (Zolgensma) — early treatment critical"
  },
  {
    id: "gaucher",
    name: "Gaucher Disease",
    gene: "GBA",
    variantId: "rs76763715",
    chromosome: "1",
    inheritance: "autosomal_recessive",
    severity: "moderate",
    description: "Buildup of fatty substances in organs due to enzyme deficiency.",
    affectedFrequency: "1 in 40,000 general population",
    carrierFrequency: "1 in 15 Ashkenazi Jews",
    symptoms: ["Enlarged liver/spleen", "Bone pain", "Anemia", "Fatigue"],
    management: "Enzyme replacement therapy (ERT) — very effective for Type 1"
  },
  {
    id: "fragile-x",
    name: "Fragile X Syndrome",
    gene: "FMR1",
    variantId: "rs104894734",
    chromosome: "X",
    inheritance: "x_linked",
    severity: "moderate",
    description: "Most common inherited cause of intellectual disability.",
    affectedFrequency: "1 in 4,000 males, 1 in 8,000 females",
    carrierFrequency: "1 in 150 females (premutation)",
    symptoms: ["Intellectual disability", "Autism features", "Anxiety", "Physical features"],
    management: "Early intervention, behavioral therapy, educational support"
  },
  {
    id: "hemophilia-a",
    name: "Hemophilia A",
    gene: "F8",
    variantId: "rs137852064",
    chromosome: "X",
    inheritance: "x_linked",
    severity: "high",
    description: "Deficiency in clotting Factor VIII causing uncontrolled bleeding.",
    affectedFrequency: "1 in 5,000 male births",
    carrierFrequency: "1 in 5,000 females (carriers)",
    symptoms: ["Prolonged bleeding", "Joint bleeds", "Internal bleeding", "Easy bruising"],
    management: "Factor VIII replacement therapy, gene therapy emerging"
  },
  {
    id: "wilson-disease",
    name: "Wilson Disease",
    gene: "ATP7B",
    variantId: "rs76151636",
    chromosome: "13",
    inheritance: "autosomal_recessive",
    severity: "moderate",
    description: "Copper accumulates in liver, brain, and other organs.",
    affectedFrequency: "1 in 30,000 births",
    carrierFrequency: "1 in 90 general population",
    symptoms: ["Liver disease", "Neurological symptoms", "Psychiatric symptoms", "Kayser-Fleischer rings"],
    management: "Copper chelation (penicillamine), zinc supplementation, liver transplant if severe"
  },
  {
    id: "mcad",
    name: "MCAD Deficiency",
    gene: "ACADM",
    variantId: "rs77931234",
    chromosome: "1",
    inheritance: "autosomal_recessive",
    severity: "moderate",
    description: "Inability to break down medium-chain fatty acids for energy.",
    affectedFrequency: "1 in 15,000 births",
    carrierFrequency: "1 in 60 Northern Europeans",
    symptoms: ["Hypoglycemia episodes", "Vomiting", "Lethargy", "Sudden death if undetected"],
    management: "Avoid fasting, high carbohydrate diet, emergency glucose during illness"
  },
  {
    id: "huntington",
    name: "Huntington Disease",
    gene: "HTT",
    variantId: "rs523349",
    chromosome: "4",
    inheritance: "autosomal_dominant",
    severity: "critical",
    description: "Progressive brain disorder causing movement, cognitive, and psychiatric symptoms.",
    affectedFrequency: "1 in 10,000-20,000 births",
    carrierFrequency: "N/A (dominant — carriers are affected)",
    symptoms: ["Involuntary movements", "Cognitive decline", "Psychiatric disorders", "Weight loss"],
    management: "No cure — symptom management only. Onset typically 30-50 years."
  }
];

// Build lookup maps for O(1) access
const BY_VARIANT_ID = {};
const BY_GENE = {};

DISEASE_DATABASE.forEach(disease => {
  BY_VARIANT_ID[disease.variantId] = disease;
  if (!BY_GENE[disease.gene]) BY_GENE[disease.gene] = [];
  BY_GENE[disease.gene].push(disease);
});

module.exports = {
  DISEASE_DATABASE,
  BY_VARIANT_ID,
  BY_GENE,
  getDiseaseByVariant: (variantId) => BY_VARIANT_ID[variantId] || null,
  getDiseasesByGene: (gene) => BY_GENE[gene] || [],
  getAllDiseases: () => DISEASE_DATABASE
};
