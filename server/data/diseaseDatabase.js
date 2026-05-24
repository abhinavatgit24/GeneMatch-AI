// GeneMatch Disease Database
// Maps genetic variants to inherited diseases with Mendelian inheritance patterns
// Educational use only - not clinically validated

const DISEASE_DATABASE = [
  // ── AUTOSOMAL RECESSIVE ──────────────────────────────────────────────────
  {
    id: "sickle-cell",
    name: "Sickle Cell Anemia",
    gene: "HBB", variantId: "rs334", chromosome: "11",
    inheritance: "autosomal_recessive", severity: "high",
    description: "Affects red blood cell shape, causing chronic pain and organ damage.",
    affectedFrequency: "1 in 365 African American births",
    carrierFrequency: "1 in 13 African Americans",
    symptoms: ["Chronic pain", "Anemia", "Organ damage", "Increased infection risk"],
    management: "Regular monitoring, hydroxyurea therapy, bone marrow transplant in severe cases"
  },
  {
    id: "cystic-fibrosis",
    name: "Cystic Fibrosis",
    gene: "CFTR", variantId: "rs113993960", chromosome: "7",
    inheritance: "autosomal_recessive", severity: "high",
    description: "Causes thick mucus buildup in lungs and digestive system.",
    affectedFrequency: "1 in 3,500 Caucasian births",
    carrierFrequency: "1 in 25 Caucasians",
    symptoms: ["Lung infections", "Digestive issues", "Infertility in males", "Growth problems"],
    management: "Chest physiotherapy, CFTR modulators (Trikafta), enzyme replacement"
  },
  {
    id: "tay-sachs",
    name: "Tay-Sachs Disease",
    gene: "HEXA", variantId: "rs80338900", chromosome: "15",
    inheritance: "autosomal_recessive", severity: "critical",
    description: "Destroys nerve cells in the brain and spinal cord. Fatal in early childhood.",
    affectedFrequency: "1 in 3,600 Ashkenazi Jewish births",
    carrierFrequency: "1 in 30 Ashkenazi Jews",
    symptoms: ["Progressive neurological decline", "Muscle weakness", "Blindness", "Seizures"],
    management: "No cure — supportive care only. Fatal typically by age 4-5."
  },
  {
    id: "pku",
    name: "Phenylketonuria (PKU)",
    gene: "PAH", variantId: "rs5030858", chromosome: "12",
    inheritance: "autosomal_recessive", severity: "moderate",
    description: "Inability to metabolize phenylalanine, leading to intellectual disability if untreated.",
    affectedFrequency: "1 in 10,000-15,000 births",
    carrierFrequency: "1 in 50 general population",
    symptoms: ["Intellectual disability (if untreated)", "Behavioral problems", "Seizures", "Skin rashes"],
    management: "Phenylalanine-restricted diet from birth. Excellent outcomes with early treatment."
  },
  {
    id: "beta-thalassemia",
    name: "Beta-Thalassemia",
    gene: "HBB", variantId: "rs33971440", chromosome: "11",
    inheritance: "autosomal_recessive", severity: "high",
    description: "Reduced or absent beta-globin production causing severe anemia.",
    affectedFrequency: "1 in 100,000 general population",
    carrierFrequency: "1 in 20 Mediterranean/South Asian populations",
    symptoms: ["Severe anemia", "Bone deformities", "Growth retardation", "Organ enlargement"],
    management: "Regular blood transfusions, iron chelation, bone marrow transplant"
  },
  {
    id: "sma",
    name: "Spinal Muscular Atrophy (SMA)",
    gene: "SMN1", variantId: "rs80356408", chromosome: "5",
    inheritance: "autosomal_recessive", severity: "critical",
    description: "Progressive muscle-wasting disease affecting motor neurons.",
    affectedFrequency: "1 in 6,000-10,000 births",
    carrierFrequency: "1 in 40-60 general population",
    symptoms: ["Progressive muscle weakness", "Breathing difficulties", "Loss of mobility"],
    management: "Nusinersen (Spinraza), onasemnogene abeparvovec (Zolgensma) — early treatment critical"
  },
  {
    id: "gaucher",
    name: "Gaucher Disease",
    gene: "GBA", variantId: "rs76763715", chromosome: "1",
    inheritance: "autosomal_recessive", severity: "moderate",
    description: "Buildup of fatty substances in organs due to enzyme deficiency.",
    affectedFrequency: "1 in 40,000 general population",
    carrierFrequency: "1 in 15 Ashkenazi Jews",
    symptoms: ["Enlarged liver/spleen", "Bone pain", "Anemia", "Fatigue"],
    management: "Enzyme replacement therapy (ERT) — very effective for Type 1"
  },
  {
    id: "wilson-disease",
    name: "Wilson Disease",
    gene: "ATP7B", variantId: "rs76151636", chromosome: "13",
    inheritance: "autosomal_recessive", severity: "moderate",
    description: "Copper accumulates in liver, brain, and other organs.",
    affectedFrequency: "1 in 30,000 births",
    carrierFrequency: "1 in 90 general population",
    symptoms: ["Liver disease", "Neurological symptoms", "Psychiatric symptoms", "Kayser-Fleischer rings"],
    management: "Copper chelation (penicillamine), zinc supplementation, liver transplant if severe"
  },
  {
    id: "mcad",
    name: "MCAD Deficiency",
    gene: "ACADM", variantId: "rs77931234", chromosome: "1",
    inheritance: "autosomal_recessive", severity: "moderate",
    description: "Inability to break down medium-chain fatty acids for energy.",
    affectedFrequency: "1 in 15,000 births",
    carrierFrequency: "1 in 60 Northern Europeans",
    symptoms: ["Hypoglycemia episodes", "Vomiting", "Lethargy", "Sudden death if undetected"],
    management: "Avoid fasting, high carbohydrate diet, emergency glucose during illness"
  },
  {
    id: "niemann-pick-a",
    name: "Niemann-Pick Disease Type A",
    gene: "SMPD1", variantId: "rs120074117", chromosome: "11",
    inheritance: "autosomal_recessive", severity: "critical",
    description: "Sphingomyelin accumulates in lysosomes, causing severe neurodegeneration.",
    affectedFrequency: "1 in 40,000 Ashkenazi Jewish births",
    carrierFrequency: "1 in 80 Ashkenazi Jews",
    symptoms: ["Rapid neurological regression", "Enlarged liver/spleen", "Lung disease", "Death by age 3"],
    management: "No cure — palliative care. Miglustat for Type C variant."
  },
  {
    id: "sandhoff",
    name: "Sandhoff Disease",
    gene: "HEXB", variantId: "rs28940579", chromosome: "5",
    inheritance: "autosomal_recessive", severity: "critical",
    description: "Lysosomal storage disorder closely related to Tay-Sachs; affects both ganglioside hydrolases.",
    affectedFrequency: "1 in 300,000 general population",
    carrierFrequency: "1 in 300 general population",
    symptoms: ["Neurological deterioration", "Muscle weakness", "Blindness", "Seizures"],
    management: "No disease-modifying treatment — supportive care only."
  },
  {
    id: "galactosemia",
    name: "Classic Galactosemia",
    gene: "GALT", variantId: "rs2230994", chromosome: "9",
    inheritance: "autosomal_recessive", severity: "high",
    description: "Inability to metabolize galactose, causing liver failure and intellectual disability if untreated.",
    affectedFrequency: "1 in 30,000-60,000 births",
    carrierFrequency: "1 in 100 general population",
    symptoms: ["Liver failure", "Intellectual disability", "Cataracts", "Sepsis in newborns"],
    management: "Strict galactose-free diet from birth. Newborn screening critical."
  },
  {
    id: "maple-syrup-urine",
    name: "Maple Syrup Urine Disease (MSUD)",
    gene: "BCKDHA", variantId: "rs121912706", chromosome: "19",
    inheritance: "autosomal_recessive", severity: "high",
    description: "Branched-chain amino acid metabolism defect causing neurotoxicity.",
    affectedFrequency: "1 in 185,000 births globally; 1 in 380 Mennonite births",
    carrierFrequency: "1 in 200 general population",
    symptoms: ["Encephalopathy", "Maple syrup odour in urine", "Poor feeding", "Metabolic crisis"],
    management: "Branched-chain amino acid-restricted diet; liver transplant resolves metabolic defect"
  },
  {
    id: "homocystinuria",
    name: "Homocystinuria",
    gene: "CBS", variantId: "rs5742905", chromosome: "21",
    inheritance: "autosomal_recessive", severity: "moderate",
    description: "Deficiency of cystathionine beta-synthase causing homocysteine accumulation.",
    affectedFrequency: "1 in 200,000-335,000 births",
    carrierFrequency: "1 in 300 general population",
    symptoms: ["Lens dislocation", "Skeletal abnormalities", "Intellectual disability", "Thromboembolism"],
    management: "B6 supplementation in responsive cases; methionine-restricted diet; betaine therapy"
  },
  {
    id: "pompe",
    name: "Pompe Disease (GSD Type II)",
    gene: "GAA", variantId: "rs28940574", chromosome: "17",
    inheritance: "autosomal_recessive", severity: "high",
    description: "Glycogen accumulates in muscle cells due to acid alpha-glucosidase deficiency.",
    affectedFrequency: "1 in 40,000 births",
    carrierFrequency: "1 in 100 general population",
    symptoms: ["Progressive muscle weakness", "Respiratory failure", "Cardiomegaly (infantile)", "Mobility loss"],
    management: "Enzyme replacement therapy (alglucosidase alfa/avalglucosidase alfa) — early treatment crucial"
  },
  {
    id: "fabry",
    name: "Fabry Disease",
    gene: "GLA", variantId: "rs104894834", chromosome: "X",
    inheritance: "x_linked", severity: "high",
    description: "Alpha-galactosidase A deficiency causes globotriaosylceramide accumulation in vessels and organs.",
    affectedFrequency: "1 in 40,000-170,000 births",
    carrierFrequency: "1 in 40,000 females (carriers symptomatic in 70%)",
    symptoms: ["Neuropathic pain", "Renal failure", "Cardiomyopathy", "Stroke", "Skin lesions"],
    management: "Enzyme replacement therapy (agalsidase); migalastat for amenable variants"
  },
  {
    id: "mucopolysaccharidosis-i",
    name: "Mucopolysaccharidosis Type I (MPS I / Hurler)",
    gene: "IDUA", variantId: "rs121965061", chromosome: "4",
    inheritance: "autosomal_recessive", severity: "critical",
    description: "Alpha-L-iduronidase deficiency causes GAG accumulation in tissues and organs.",
    affectedFrequency: "1 in 100,000 births",
    carrierFrequency: "1 in 160 general population",
    symptoms: ["Coarse facial features", "Corneal clouding", "Cognitive decline", "Skeletal dysplasia"],
    management: "Hematopoietic stem cell transplant (early); laronidase ERT for attenuated forms"
  },
  {
    id: "krabbe",
    name: "Krabbe Disease",
    gene: "GALC", variantId: "rs80338748", chromosome: "14",
    inheritance: "autosomal_recessive", severity: "critical",
    description: "Galactocerebrosidase deficiency causes rapid demyelination of the nervous system.",
    affectedFrequency: "1 in 100,000 births",
    carrierFrequency: "1 in 150 general population",
    symptoms: ["Rapid neurological decline", "Irritability", "Muscle stiffness", "Blindness"],
    management: "HSCT before symptom onset; no effective treatment after onset"
  },
  {
    id: "metachromatic-leukodystrophy",
    name: "Metachromatic Leukodystrophy (MLD)",
    gene: "ARSA", variantId: "rs28940868", chromosome: "22",
    inheritance: "autosomal_recessive", severity: "critical",
    description: "Arylsulfatase A deficiency causes sulfatide accumulation and progressive demyelination.",
    affectedFrequency: "1 in 40,000-160,000 births",
    carrierFrequency: "1 in 120 general population",
    symptoms: ["Gait disturbance", "Cognitive regression", "Peripheral neuropathy", "Behavioral changes"],
    management: "Atidarsagene autotemcel (Libmeldy) gene therapy — approved for pre-symptomatic/early-symptomatic"
  },
  {
    id: "friedreich-ataxia",
    name: "Friedreich Ataxia",
    gene: "FXN", variantId: "rs104893751", chromosome: "9",
    inheritance: "autosomal_recessive", severity: "high",
    description: "GAA trinucleotide repeat expansion causes frataxin deficiency and mitochondrial dysfunction.",
    affectedFrequency: "1 in 50,000 births",
    carrierFrequency: "1 in 100 general population",
    symptoms: ["Progressive ataxia", "Cardiomyopathy", "Diabetes", "Scoliosis", "Loss of ambulation"],
    management: "Omaveloxolone (Skyclarys) approved 2023; cardiac management; physiotherapy"
  },
  {
    id: "alpha-1-antitrypsin",
    name: "Alpha-1 Antitrypsin Deficiency",
    gene: "SERPINA1", variantId: "rs28929474", chromosome: "14",
    inheritance: "autosomal_recessive", severity: "moderate",
    description: "Deficiency of a protective lung and liver protein, leading to emphysema and cirrhosis.",
    affectedFrequency: "1 in 2,500 Northern European births",
    carrierFrequency: "1 in 25 Northern Europeans (MZ genotype)",
    symptoms: ["Early-onset emphysema", "Liver cirrhosis", "Panniculitis", "COPD"],
    management: "Smoking cessation critical; augmentation therapy (Prolastin-C); liver transplant"
  },
  {
    id: "congenital-adrenal-hyperplasia",
    name: "Congenital Adrenal Hyperplasia (CAH)",
    gene: "CYP21A2", variantId: "rs6475", chromosome: "6",
    inheritance: "autosomal_recessive", severity: "high",
    description: "21-hydroxylase deficiency impairs cortisol synthesis, causing androgen excess.",
    affectedFrequency: "1 in 15,000 births (classic form)",
    carrierFrequency: "1 in 60 general population",
    symptoms: ["Adrenal crisis in newborns", "Virilization in females", "Salt-wasting", "Precocious puberty"],
    management: "Lifelong glucocorticoid and mineralocorticoid replacement; surgical correction in females"
  },
  {
    id: "biotinidase-deficiency",
    name: "Biotinidase Deficiency",
    gene: "BTD", variantId: "rs28934604", chromosome: "3",
    inheritance: "autosomal_recessive", severity: "moderate",
    description: "Inability to recycle biotin, causing multiple carboxylase deficiency.",
    affectedFrequency: "1 in 60,000 births",
    carrierFrequency: "1 in 120 general population",
    symptoms: ["Seizures", "Hypotonia", "Hearing loss", "Optic atrophy", "Skin rash"],
    management: "Lifelong biotin supplementation — excellent outcomes with early treatment"
  },
  {
    id: "propionic-acidemia",
    name: "Propionic Acidemia",
    gene: "PCCA", variantId: "rs121912688", chromosome: "13",
    inheritance: "autosomal_recessive", severity: "high",
    description: "Propionyl-CoA carboxylase deficiency causes toxic organic acid accumulation.",
    affectedFrequency: "1 in 100,000-150,000 births",
    carrierFrequency: "1 in 200 general population",
    symptoms: ["Metabolic crisis", "Cardiomyopathy", "Intellectual disability", "Bone marrow suppression"],
    management: "Protein-restricted diet, carnitine supplementation, liver transplant in severe cases"
  },
  {
    id: "methylmalonic-acidemia",
    name: "Methylmalonic Acidemia (MMA)",
    gene: "MUT", variantId: "rs121912692", chromosome: "6",
    inheritance: "autosomal_recessive", severity: "high",
    description: "Methylmalonyl-CoA mutase deficiency causes systemic metabolic acidosis.",
    affectedFrequency: "1 in 50,000-100,000 births",
    carrierFrequency: "1 in 150 general population",
    symptoms: ["Metabolic crisis", "Renal failure", "Pancreatitis", "Neurological damage"],
    management: "Low-protein diet, B12 supplementation, combined liver-kidney transplant"
  },
  {
    id: "glutaric-aciduria-1",
    name: "Glutaric Aciduria Type 1",
    gene: "GCDH", variantId: "rs28940278", chromosome: "19",
    inheritance: "autosomal_recessive", severity: "moderate",
    description: "Glutaryl-CoA dehydrogenase deficiency; acute striatal injury during febrile illness.",
    affectedFrequency: "1 in 30,000-100,000 births",
    carrierFrequency: "1 in 100 general population",
    symptoms: ["Macrocephaly", "Dystonia", "Striatal injury after illness", "Encephalopathic crisis"],
    management: "Riboflavin, carnitine, low-lysine diet; emergency protocol during illness"
  },
  {
    id: "tyrosinemia-1",
    name: "Hereditary Tyrosinemia Type 1",
    gene: "FAH", variantId: "rs80338901", chromosome: "15",
    inheritance: "autosomal_recessive", severity: "high",
    description: "Fumarylacetoacetase deficiency causes hepatotoxic metabolite accumulation.",
    affectedFrequency: "1 in 100,000-120,000 births; 1 in 16,000 in Quebec",
    carrierFrequency: "1 in 150 general population",
    symptoms: ["Liver failure", "Hepatocellular carcinoma risk", "Renal tubular dysfunction", "Neurological crises"],
    management: "Nitisinone (NTBC) + low-tyrosine/phenylalanine diet; liver transplant if NTBC fails"
  },
  {
    id: "isovaleric-acidemia",
    name: "Isovaleric Acidemia",
    gene: "IVD", variantId: "rs201722854", chromosome: "15",
    inheritance: "autosomal_recessive", severity: "moderate",
    description: "Isovaleryl-CoA dehydrogenase deficiency causes leucine catabolism block.",
    affectedFrequency: "1 in 230,000 births",
    carrierFrequency: "1 in 300 general population",
    symptoms: ["Metabolic acidosis", "Sweaty feet odour", "Vomiting", "Intellectual disability"],
    management: "Leucine-restricted diet, glycine and carnitine supplementation"
  },
  {
    id: "zellweger",
    name: "Zellweger Spectrum Disorder",
    gene: "PEX1", variantId: "rs137853140", chromosome: "7",
    inheritance: "autosomal_recessive", severity: "critical",
    description: "Peroxisome biogenesis failure causes multisystem developmental impairment.",
    affectedFrequency: "1 in 50,000 births",
    carrierFrequency: "1 in 100 general population",
    symptoms: ["Hypotonia", "Seizures", "Craniofacial abnormalities", "Liver dysfunction", "Retinal dystrophy"],
    management: "Supportive care; docosahexaenoic acid (DHA) supplementation; no curative therapy"
  },
  {
    id: "alkaptonuria",
    name: "Alkaptonuria",
    gene: "HGD", variantId: "rs28940579b", chromosome: "3",
    inheritance: "autosomal_recessive", severity: "moderate",
    description: "Homogentisate dioxygenase deficiency causes homogentisic acid accumulation in connective tissue.",
    affectedFrequency: "1 in 250,000-1,000,000 births",
    carrierFrequency: "1 in 500 general population",
    symptoms: ["Dark urine", "Ochronosis (dark pigmentation)", "Severe arthritis", "Cardiac valve disease"],
    management: "Nitisinone reduces HGA levels; joint replacement for severe arthritis"
  },
  {
    id: "cystinosis",
    name: "Cystinosis",
    gene: "CTNS", variantId: "rs104886003", chromosome: "17",
    inheritance: "autosomal_recessive", severity: "high",
    description: "Lysosomal cystine transporter defect causes cystine crystal accumulation in organs.",
    affectedFrequency: "1 in 100,000-200,000 births",
    carrierFrequency: "1 in 200 general population",
    symptoms: ["Renal Fanconi syndrome", "Renal failure", "Corneal crystals", "Photophobia", "Myopathy"],
    management: "Cysteamine therapy depletes lysosomal cystine; renal transplant for end-stage disease"
  },
  // ── X-LINKED ─────────────────────────────────────────────────────────────
  {
    id: "fragile-x",
    name: "Fragile X Syndrome",
    gene: "FMR1", variantId: "rs104894734", chromosome: "X",
    inheritance: "x_linked", severity: "moderate",
    description: "Most common inherited cause of intellectual disability.",
    affectedFrequency: "1 in 4,000 males, 1 in 8,000 females",
    carrierFrequency: "1 in 150 females (premutation)",
    symptoms: ["Intellectual disability", "Autism features", "Anxiety", "Physical features"],
    management: "Early intervention, behavioral therapy, educational support"
  },
  {
    id: "hemophilia-a",
    name: "Hemophilia A",
    gene: "F8", variantId: "rs137852064", chromosome: "X",
    inheritance: "x_linked", severity: "high",
    description: "Deficiency in clotting Factor VIII causing uncontrolled bleeding.",
    affectedFrequency: "1 in 5,000 male births",
    carrierFrequency: "1 in 5,000 females (carriers)",
    symptoms: ["Prolonged bleeding", "Joint bleeds", "Internal bleeding", "Easy bruising"],
    management: "Factor VIII replacement therapy, gene therapy (valoctocogene roxaparvovec) emerging"
  },
  {
    id: "hemophilia-b",
    name: "Hemophilia B",
    gene: "F9", variantId: "rs137852065", chromosome: "X",
    inheritance: "x_linked", severity: "high",
    description: "Factor IX deficiency causing a bleeding diathesis clinically identical to Haemophilia A.",
    affectedFrequency: "1 in 30,000 male births",
    carrierFrequency: "1 in 30,000 females (carriers)",
    symptoms: ["Joint bleeds", "Muscle haematomas", "Prolonged bleeding", "Intracranial bleeding"],
    management: "Factor IX replacement; etranacogene dezaparvovec (Hemgenix) gene therapy approved 2022"
  },
  {
    id: "duchenne-bmd",
    name: "Duchenne / Becker Muscular Dystrophy",
    gene: "DMD", variantId: "rs28933398", chromosome: "X",
    inheritance: "x_linked", severity: "critical",
    description: "Dystrophin gene mutations cause progressive skeletal and cardiac muscle loss.",
    affectedFrequency: "1 in 3,500 male births (Duchenne)",
    carrierFrequency: "1 in 3,500 females (carriers, ~20% symptomatic)",
    symptoms: ["Progressive muscle weakness", "Loss of ambulation", "Cardiomyopathy", "Respiratory failure"],
    management: "Corticosteroids, exon-skipping therapy (eteplirsen), ataluren; cardiac/respiratory support"
  },
  {
    id: "g6pd",
    name: "G6PD Deficiency",
    gene: "G6PD", variantId: "rs1050828", chromosome: "X",
    inheritance: "x_linked", severity: "moderate",
    description: "Glucose-6-phosphate dehydrogenase deficiency renders red cells vulnerable to oxidative haemolysis.",
    affectedFrequency: "~400 million affected globally; highest in malaria-endemic regions",
    carrierFrequency: "~8% globally (X-linked, high frequency in some populations)",
    symptoms: ["Haemolytic anaemia episodes", "Jaundice", "Triggered by fava beans/drugs/infections"],
    management: "Avoid triggers (oxidant drugs, fava beans); supportive transfusion during acute crises"
  },
  {
    id: "adrenoleukodystrophy",
    name: "X-linked Adrenoleukodystrophy (ALD)",
    gene: "ABCD1", variantId: "rs28934610", chromosome: "X",
    inheritance: "x_linked", severity: "critical",
    description: "Very long-chain fatty acid accumulation causes adrenal insufficiency and cerebral demyelination.",
    affectedFrequency: "1 in 20,000 births",
    carrierFrequency: "1 in 20,000 females (carriers, 20% develop symptoms)",
    symptoms: ["Rapid cerebral demyelination", "Adrenal insufficiency", "Peripheral neuropathy"],
    management: "Hematopoietic stem cell transplant; elivaldogene autotemcel gene therapy; Lorenzo's oil"
  },
  {
    id: "wiskott-aldrich",
    name: "Wiskott-Aldrich Syndrome",
    gene: "WAS", variantId: "rs137852570", chromosome: "X",
    inheritance: "x_linked", severity: "high",
    description: "WASp protein deficiency causes combined immunodeficiency, thrombocytopenia, and eczema.",
    affectedFrequency: "1 in 100,000 male births",
    carrierFrequency: "1 in 100,000 females (carriers, usually asymptomatic)",
    symptoms: ["Severe thrombocytopenia", "Recurrent infections", "Eczema", "Autoimmunity", "Lymphoma risk"],
    management: "Hematopoietic stem cell transplant; OTL-103 gene therapy in trials"
  },
  // ── AUTOSOMAL DOMINANT ───────────────────────────────────────────────────
  {
    id: "huntington",
    name: "Huntington Disease",
    gene: "HTT", variantId: "rs523349", chromosome: "4",
    inheritance: "autosomal_dominant", severity: "critical",
    description: "Progressive brain disorder causing movement, cognitive, and psychiatric symptoms.",
    affectedFrequency: "1 in 10,000-20,000 births",
    carrierFrequency: "N/A (dominant — carriers are affected)",
    symptoms: ["Involuntary movements", "Cognitive decline", "Psychiatric disorders", "Weight loss"],
    management: "No cure — symptom management only. Onset typically 30-50 years."
  },
  {
    id: "marfan",
    name: "Marfan Syndrome",
    gene: "FBN1", variantId: "rs121913498", chromosome: "15",
    inheritance: "autosomal_dominant", severity: "high",
    description: "Fibrillin-1 defect causes connective tissue weakness affecting the cardiovascular system, skeleton, and eyes.",
    affectedFrequency: "1 in 5,000 births",
    carrierFrequency: "N/A (dominant)",
    symptoms: ["Aortic aneurysm/dissection", "Lens dislocation", "Tall stature", "Scoliosis", "Pectus deformity"],
    management: "Beta-blockers/ARBs to slow aortic dilatation; surveillance echocardiography; surgical repair"
  },
  {
    id: "neurofibromatosis-1",
    name: "Neurofibromatosis Type 1 (NF1)",
    gene: "NF1", variantId: "rs28933386", chromosome: "17",
    inheritance: "autosomal_dominant", severity: "moderate",
    description: "Neurofibromin loss-of-function leads to tumour predisposition and neurocutaneous features.",
    affectedFrequency: "1 in 3,000 births",
    carrierFrequency: "N/A (dominant); ~50% de novo mutations",
    symptoms: ["Café-au-lait spots", "Neurofibromas", "Lisch nodules", "Learning difficulties", "Glioma risk"],
    management: "Selumetinib for plexiform neurofibromas; regular surveillance; symptom management"
  },
  {
    id: "tuberous-sclerosis",
    name: "Tuberous Sclerosis Complex (TSC)",
    gene: "TSC1", variantId: "rs137853004", chromosome: "9",
    inheritance: "autosomal_dominant", severity: "high",
    description: "mTOR pathway dysregulation causes benign tumours in brain, kidneys, skin, and lungs.",
    affectedFrequency: "1 in 6,000-10,000 births",
    carrierFrequency: "N/A (dominant); ~66% de novo mutations",
    symptoms: ["Cortical tubers", "Epilepsy", "Renal angiomyolipomas", "Skin lesions", "Autism"],
    management: "Everolimus/sirolimus (mTOR inhibitors); anti-epileptic therapy; renal surveillance"
  },
  {
    id: "myotonic-dystrophy-1",
    name: "Myotonic Dystrophy Type 1",
    gene: "DMPK", variantId: "rs104893869", chromosome: "19",
    inheritance: "autosomal_dominant", severity: "high",
    description: "CTG repeat expansion in DMPK causes progressive myotonia and multisystem involvement.",
    affectedFrequency: "1 in 8,000 births",
    carrierFrequency: "N/A (dominant; anticipation increases severity each generation)",
    symptoms: ["Myotonia", "Progressive weakness", "Cardiac arrhythmia", "Cataracts", "Cognitive changes"],
    management: "Mexiletine for myotonia; cardiac pacing; annual cardiac monitoring; physiotherapy"
  },
  {
    id: "facioscapulohumeral-md",
    name: "Facioscapulohumeral Muscular Dystrophy (FSHD)",
    gene: "DUX4", variantId: "rs200185152", chromosome: "4",
    inheritance: "autosomal_dominant", severity: "moderate",
    description: "D4Z4 repeat contraction de-represses DUX4, causing progressive facial and limb girdle weakness.",
    affectedFrequency: "1 in 8,000-20,000 births",
    carrierFrequency: "N/A (dominant)",
    symptoms: ["Facial weakness", "Scapular winging", "Asymmetric limb weakness", "Hearing loss"],
    management: "No disease-modifying therapy — physiotherapy, scapular fixation surgery, losmapimod in trials"
  },
  {
    id: "brca1-hereditary-breast",
    name: "Hereditary Breast and Ovarian Cancer (BRCA1)",
    gene: "BRCA1", variantId: "rs28897696", chromosome: "17",
    inheritance: "autosomal_dominant", severity: "high",
    description: "BRCA1 loss-of-function greatly increases lifetime risk of breast and ovarian cancer.",
    affectedFrequency: "1 in 400 general population; 1 in 40 Ashkenazi Jews",
    carrierFrequency: "Same as affected (dominant, incomplete penetrance)",
    symptoms: ["Elevated breast cancer risk (70-80% lifetime)", "Elevated ovarian cancer risk (40-60%)", "Pancreatic cancer risk"],
    management: "Enhanced surveillance; risk-reducing mastectomy/salpingo-oophorectomy; PARP inhibitors"
  },
  {
    id: "li-fraumeni",
    name: "Li-Fraumeni Syndrome",
    gene: "TP53", variantId: "rs28934578", chromosome: "17",
    inheritance: "autosomal_dominant", severity: "critical",
    description: "Germline TP53 variants confer extreme multi-cancer predisposition from childhood.",
    affectedFrequency: "1 in 5,000-20,000 births",
    carrierFrequency: "N/A (dominant)",
    symptoms: ["Early-onset cancer (multiple types)", "Breast cancer", "Sarcomas", "Brain tumours", "Adrenocortical carcinoma"],
    management: "Intensive multi-modality surveillance (Toronto/NCCN protocols); avoid radiation where possible"
  },
  {
    id: "lynch-syndrome",
    name: "Lynch Syndrome (HNPCC)",
    gene: "MLH1", variantId: "rs63750447", chromosome: "3",
    inheritance: "autosomal_dominant", severity: "high",
    description: "DNA mismatch repair gene mutation causing hereditary colorectal and endometrial cancer predisposition.",
    affectedFrequency: "1 in 280-500 general population",
    carrierFrequency: "Same as affected (dominant, penetrance ~50-80%)",
    symptoms: ["Colorectal cancer (often <50 yr)", "Endometrial cancer", "Ovarian/gastric/urinary cancer risk"],
    management: "Annual colonoscopy from 20-25 yr; risk-reducing hysterectomy; aspirin chemoprevention"
  },
  {
    id: "vhl",
    name: "Von Hippel-Lindau Syndrome",
    gene: "VHL", variantId: "rs28934571", chromosome: "3",
    inheritance: "autosomal_dominant", severity: "high",
    description: "VHL tumour suppressor loss causes haemangioblastomas, clear cell renal carcinoma, and phaeochromocytoma.",
    affectedFrequency: "1 in 36,000 births",
    carrierFrequency: "N/A (dominant)",
    symptoms: ["CNS/retinal haemangioblastomas", "Clear cell RCC", "Phaeochromocytoma", "Pancreatic cysts"],
    management: "Belzutifan (HIF-2α inhibitor) approved 2021; surveillance MRI/ophthalmology; surgical resection"
  },
  {
    id: "multiple-endocrine-neoplasia-2",
    name: "Multiple Endocrine Neoplasia Type 2 (MEN2)",
    gene: "RET", variantId: "rs79658334", chromosome: "10",
    inheritance: "autosomal_dominant", severity: "high",
    description: "Gain-of-function RET mutations cause medullary thyroid carcinoma and phaeochromocytoma.",
    affectedFrequency: "1 in 35,000-40,000 births",
    carrierFrequency: "N/A (dominant)",
    symptoms: ["Medullary thyroid carcinoma", "Phaeochromocytoma", "Hyperparathyroidism (MEN2A)", "Marfanoid habitus (MEN2B)"],
    management: "Prophylactic thyroidectomy timing based on variant; vandetanib/cabozantinib for advanced MTC"
  },
  {
    id: "ehlers-danlos-classical",
    name: "Classical Ehlers-Danlos Syndrome",
    gene: "COL5A1", variantId: "rs121912830", chromosome: "9",
    inheritance: "autosomal_dominant", severity: "moderate",
    description: "Type V collagen haploinsufficiency causes fragile skin, hypermobile joints, and poor wound healing.",
    affectedFrequency: "1 in 20,000-40,000 births",
    carrierFrequency: "N/A (dominant)",
    symptoms: ["Skin hyperextensibility", "Atrophic scarring", "Joint hypermobility", "Easy bruising"],
    management: "Wound care; joint protection physiotherapy; low-impact exercise; no curative therapy"
  },
  {
    id: "achondroplasia",
    name: "Achondroplasia",
    gene: "FGFR3", variantId: "rs28931614", chromosome: "4",
    inheritance: "autosomal_dominant", severity: "moderate",
    description: "Gain-of-function FGFR3 variant inhibits endochondral ossification, causing short-limb dwarfism.",
    affectedFrequency: "1 in 15,000-40,000 births; ~80% de novo",
    carrierFrequency: "N/A (dominant)",
    symptoms: ["Rhizomelic short stature", "Macrocephaly", "Foramen magnum stenosis", "Spinal stenosis"],
    management: "Vosoritide (C-type natriuretic peptide analogue) approved 2021; decompression surgery"
  },
  {
    id: "osteogenesis-imperfecta",
    name: "Osteogenesis Imperfecta (Type I)",
    gene: "COL1A1", variantId: "rs121912820", chromosome: "17",
    inheritance: "autosomal_dominant", severity: "moderate",
    description: "Type I collagen haploinsufficiency causes bone fragility and blue sclerae.",
    affectedFrequency: "1 in 10,000-20,000 births",
    carrierFrequency: "N/A (dominant)",
    symptoms: ["Recurrent fractures", "Blue sclerae", "Dentinogenesis imperfecta", "Hearing loss", "Short stature"],
    management: "Bisphosphonates (pamidronate/zoledronate); physical therapy; fracture management"
  },
  {
    id: "hypertrophic-cardiomyopathy",
    name: "Hypertrophic Cardiomyopathy (HCM)",
    gene: "MYH7", variantId: "rs193922376", chromosome: "14",
    inheritance: "autosomal_dominant", severity: "high",
    description: "Beta-myosin heavy chain mutation causes asymmetric LV hypertrophy and diastolic dysfunction.",
    affectedFrequency: "1 in 500 adults",
    carrierFrequency: "N/A (dominant; penetrance increases with age)",
    symptoms: ["Dyspnoea", "Syncope", "Sudden cardiac death (young athletes)", "Atrial fibrillation"],
    management: "Mavacamten (myosin inhibitor) approved 2022; ICD for SCD prevention; septal reduction"
  },
  {
    id: "long-qt-syndrome",
    name: "Long QT Syndrome (LQT1)",
    gene: "KCNQ1", variantId: "rs199472772", chromosome: "11",
    inheritance: "autosomal_dominant", severity: "high",
    description: "Potassium channel loss-of-function prolongs cardiac repolarisation, risking fatal arrhythmia.",
    affectedFrequency: "1 in 2,000 births",
    carrierFrequency: "N/A (dominant)",
    symptoms: ["QTc prolongation", "Syncope", "Torsades de pointes", "Sudden cardiac death", "Seizures"],
    management: "Beta-blockers (nadolol); avoid QT-prolonging drugs; ICD for high-risk; left cardiac sympathectomy"
  },
  {
    id: "brugada-syndrome",
    name: "Brugada Syndrome",
    gene: "SCN5A", variantId: "rs45620037", chromosome: "3",
    inheritance: "autosomal_dominant", severity: "high",
    description: "Sodium channel loss-of-function causes a characteristic ECG pattern and ventricular fibrillation risk.",
    affectedFrequency: "1 in 2,000 births; more prevalent in Southeast Asia",
    carrierFrequency: "N/A (dominant; penetrance male-predominant)",
    symptoms: ["Characteristic Brugada ECG pattern", "Syncope", "Ventricular fibrillation", "Sudden cardiac death"],
    management: "ICD for symptomatic patients; quinidine; avoid sodium channel blockers and fever triggers"
  },
  {
    id: "familial-hypercholesterolaemia",
    name: "Familial Hypercholesterolaemia",
    gene: "LDLR", variantId: "rs28942076", chromosome: "19",
    inheritance: "autosomal_dominant", severity: "high",
    description: "LDL receptor loss-of-function causes markedly elevated LDL-C from birth, accelerating atherosclerosis.",
    affectedFrequency: "1 in 200-500 (heterozygous); 1 in 300,000 (homozygous)",
    carrierFrequency: "N/A (dominant)",
    symptoms: ["Severely elevated LDL-C", "Premature coronary artery disease", "Xanthomas", "Corneal arcus"],
    management: "High-intensity statins; PCSK9 inhibitors; ezetimibe; LDL apheresis for homozygous FH"
  },
  {
    id: "hereditary-haemochromatosis",
    name: "Hereditary Haemochromatosis",
    gene: "HFE", variantId: "rs1800562", chromosome: "6",
    inheritance: "autosomal_recessive", severity: "moderate",
    description: "HFE C282Y homozygosity causes progressive systemic iron overload.",
    affectedFrequency: "1 in 200-400 Northern European births (homozygous)",
    carrierFrequency: "1 in 8-10 Northern Europeans (heterozygous)",
    symptoms: ["Liver cirrhosis", "Bronze diabetes", "Cardiomyopathy", "Arthropathy", "Hypogonadism"],
    management: "Regular phlebotomy — highly effective when started early. Iron chelation if phlebotomy not tolerated."
  },
  {
    id: "primary-ciliary-dyskinesia",
    name: "Primary Ciliary Dyskinesia (PCD)",
    gene: "DNAI1", variantId: "rs77542162", chromosome: "9",
    inheritance: "autosomal_recessive", severity: "moderate",
    description: "Ciliary ultrastructure defect causes impaired mucociliary clearance and organ laterality defects.",
    affectedFrequency: "1 in 10,000-20,000 births",
    carrierFrequency: "1 in 60 general population",
    symptoms: ["Chronic respiratory infections", "Bronchiectasis", "Situs inversus", "Infertility", "Hearing loss"],
    management: "Aggressive airway clearance; antibiotics; hearing aids; assisted reproduction"
  },
  {
    id: "usher-syndrome-1",
    name: "Usher Syndrome Type I",
    gene: "MYO7A", variantId: "rs104894302", chromosome: "11",
    inheritance: "autosomal_recessive", severity: "high",
    description: "Myosin VIIA defect causes profound congenital deafness and progressive retinitis pigmentosa.",
    affectedFrequency: "1 in 25,000 births",
    carrierFrequency: "1 in 75 general population",
    symptoms: ["Profound bilateral deafness", "Retinitis pigmentosa", "Vestibular dysfunction", "Progressive vision loss"],
    management: "Cochlear implantation; low-vision aids; retinal gene therapy in trials"
  },
  {
    id: "alport-syndrome",
    name: "Alport Syndrome",
    gene: "COL4A5", variantId: "rs104886466", chromosome: "X",
    inheritance: "x_linked", severity: "high",
    description: "Type IV collagen mutation causes glomerular basement membrane defect, progressive nephropathy, and hearing loss.",
    affectedFrequency: "1 in 50,000 births",
    carrierFrequency: "1 in 50,000 females (carriers, ~70% develop haematuria)",
    symptoms: ["Haematuria", "Progressive renal failure", "Sensorineural hearing loss", "Ocular defects"],
    management: "ACE inhibitors early to slow renal progression; renal transplant; sparsentan in trials"
  },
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
  getDiseasesByGene:   (gene)      => BY_GENE[gene] || [],
  getAllDiseases:       ()          => DISEASE_DATABASE
};
