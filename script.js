/* =========================================================================
   ExamPrep Pro — Complete Offline Engine + 200 Entrance Questions
   50 per Subject: 20 Old Entrance Exam (2015–2018) + 30 New Curriculum
   Works directly with your existing index.html (no HTML edits required)
   ========================================================================= */

const STORAGE_KEYS = {
  CUSTOM_QS: "examprep_pro_bank_v2_200",
  HISTORY: "examprep_pro_history_v1",
  MISTAKES: "examprep_pro_mistakes_v1",
  SESSION: "examprep_pro_active_session_v1",
  PREFS: "examprep_pro_prefs_v1"
};

const SUBJECT_META = {
  Biology: { icon: "🧬", accent: "#16a34a", desc: "Biotechnology, genetics, physiology & climate" },
  Mathematics: { icon: "📐", accent: "#2563eb", desc: "Calculus, matrices, LP & business math" },
  Physics: { icon: "⚡", accent: "#d97706", desc: "Mechanics, fluids, nuclear & electronics" },
  Chemistry: { icon: "🧪", accent: "#9333ea", desc: "Equilibria, industrial, polymers & organic" }
};

function expandBank(subject, prefix, rows) {
  return rows.map((r, i) => ({
    id: `${prefix}-${i + 1}`,
    subject,
    topic: r[0],
    difficulty: r[1],
    year: r[2],
    source: r[3],
    question: r[4],
    options: r[5],
    answer: r[6],
    explanation: r[7],
    ref: r[8]
  }));
}

/* ==================== 200 BUILT-IN ENTRANCE QUESTIONS ==================== */
const DEFAULT_QUESTIONS = [
  // ---------- BIOLOGY (50: 20 Old Exam + 30 New Curriculum) ----------
  ...expandBank("Biology", "bio", [
    ["Cellular Respiration","Easy",2015,"Old Exam","Where does the Krebs cycle occur in eukaryotic cells?",["Cytoplasm","Mitochondrial matrix","Inner membrane","Chloroplast stroma"],1,"Pyruvate forms acetyl-CoA which enters the Krebs cycle inside the mitochondrial matrix.","EUEE 2015 / G12 Bio U3"],
    ["Molecular Genetics","Easy",2015,"Old Exam","Which enzyme unwinds the DNA double helix by breaking hydrogen bonds during replication?",["DNA helicase","DNA ligase","DNA polymerase","RNA primase"],0,"DNA helicase separates the two strands at the replication fork.","EUEE 2015 / G11 Bio U4"],
    ["Photosynthesis","Easy",2015,"Old Exam","In which part of the chloroplast does the Calvin cycle take place?",["Stroma","Thylakoid lumen","Outer membrane","Grana"],0,"ATP and NADPH from the light reactions drive carbon fixation in the stroma.","EUEE 2015 / G12 Bio U3"],
    ["Cell Transport","Easy",2015,"Old Exam","Net movement of water across a selectively permeable membrane down a water potential gradient is:",["Active transport","Endocytosis","Osmosis","Exocytosis"],2,"Osmosis is passive diffusion of water from higher to lower water potential.","EUEE 2015 / G9 Bio U3"],
    ["Enzymes","Medium",2015,"Old Exam","Which factor breaks hydrogen and ionic bonds in an enzyme's active site, causing irreversible loss of function?",["Optimal pH","Excessive high temperature","Increased substrate","Presence of cofactor"],1,"Extreme heat denatures the 3D tertiary structure of the protein enzyme.","EUEE 2015 / G11 Bio U3"],
    ["Excretion","Easy",2016,"Old Exam","What is the structural and functional filtration unit of the human kidney?",["Alveolus","Neuron","Hepatocyte","Nephron"],3,"Each kidney contains about one million nephrons for filtration and reabsorption.","EUEE 2016 / G11 Bio U5"],
    ["Microbiology","Hard",2016,"Old Exam","Why do Gram-positive bacteria retain the purple crystal violet stain?",["Thick peptidoglycan cell wall","Outer lipopolysaccharide layer","Absence of plasma membrane","Presence of flagella"],0,"The thick cross-linked peptidoglycan wall traps the crystal violet-iodine complex.","EUEE 2016 / G12 Bio U2"],
    ["Evolution","Medium",2016,"Old Exam","Structures with similar embryonic origin but different functions (e.g., bat wing and human arm) are:",["Analogous","Homologous","Vestigial","Convergent"],1,"Homologous structures indicate common ancestry and divergent evolution.","EUEE 2016 / G12 Bio U4"],
    ["Cell Division","Medium",2016,"Old Exam","During which stage of meiosis does crossing over between homologous chromosomes occur?",["Prophase I","Metaphase I","Anaphase II","Telophase I"],0,"Non-sister chromatids exchange genetic segments during synapsis in prophase I.","EUEE 2016 / G10 Bio U4"],
    ["Enzymes","Hard",2016,"Old Exam","A competitive enzyme inhibitor reduces reaction rate by:",["Binding the allosteric site","Competing with substrate for the active site","Denaturing the enzyme","Lowering activation energy"],1,"Competitive inhibitors mimic the substrate and temporarily block the active site.","EUEE 2016 / G11 Bio U3"],
    ["Mendelian Genetics","Medium",2017,"Old Exam","In a monohybrid cross between two heterozygous tall pea plants (Tt × Tt), the phenotypic ratio is:",["1 : 1","1 : 2 : 1","3 : 1","9 : 3 : 3 : 1"],2,"Genotypes are 1 TT : 2 Tt : 1 tt, yielding 3 tall to 1 short phenotype.","EUEE 2017 / G11 Bio U4"],
    ["Endocrine System","Medium",2017,"Old Exam","Which pancreatic hormone lowers high blood glucose by promoting glycogen synthesis in the liver?",["Glucagon","Adrenaline","Insulin","Thyroxine"],2,"Beta cells of the islets of Langerhans secrete insulin to increase glucose uptake.","EUEE 2017 / G11 Bio U5"],
    ["Ecology","Hard",2017,"Old Exam","Which ecological pyramid is ALWAYS upright in every stable ecosystem?",["Pyramid of numbers","Pyramid of energy","Pyramid of biomass","Pyramid of decomposers"],1,"Energy decreases at each trophic level due to heat loss (Second Law of Thermodynamics).","EUEE 2017 / G10 Bio U6"],
    ["Cellular Respiration","Hard",2017,"Old Exam","What is the final electron acceptor at the end of the aerobic electron transport chain?",["NAD+","FAD","Oxygen","Carbon dioxide"],2,"Oxygen combines with electrons and H+ ions to form water.","EUEE 2017 / G12 Bio U3"],
    ["Plant Biology","Medium",2017,"Old Exam","Which plant vascular tissue transports dissolved sugars from leaves to roots?",["Xylem","Phloem","Cortex","Pith"],1,"Phloem sieve tubes carry sucrose via translocation from source to sink.","EUEE 2017 / G10 Bio U2"],
    ["Human Circulation","Medium",2018,"Old Exam","Which vessel carries oxygenated blood from the lungs directly to the left atrium?",["Pulmonary artery","Pulmonary vein","Superior vena cava","Aorta"],1,"Pulmonary veins return oxygen-rich blood from pulmonary capillaries to the left atrium.","EUEE 2018 / G11 Bio U5"],
    ["Cell Organelles","Easy",2018,"Old Exam","Which organelle modifies, sorts, and packages proteins into vesicles for secretion?",["Lysosome","Golgi apparatus","Ribosome","Peroxisome"],1,"The Golgi apparatus processes ER proteins and ships them in vesicles.","EUEE 2018 / G9 Bio U3"],
    ["Molecular Genetics","Medium",2018,"Old Exam","On mRNA, the start codon AUG codes for which amino acid in eukaryotes?",["Methionine","Valine","Glycine","Leucine"],0,"Translation initiates at AUG with a tRNA carrying methionine.","EUEE 2018 / G11 Bio U4"],
    ["Nervous System","Medium",2018,"Old Exam","What is the microscopic gap across which neurotransmitters pass from one neuron to another?",["Axon hillock","Myelin sheath","Synapse","Node of Ranvier"],2,"Chemicals diffuse across the synaptic cleft to stimulate the postsynaptic cell.","EUEE 2018 / G12 Bio U5"],
    ["Evolution","Hard",2018,"Old Exam","In Hardy-Weinberg equilibrium (p² + 2pq + q² = 1), if q = 0.4, what is the frequency of heterozygotes (2pq)?",["0.16","0.36","0.48","0.24"],2,"p = 1 − 0.4 = 0.6, so 2pq = 2(0.6)(0.4) = 0.48.","EUEE 2018 / G12 Bio U4"],

    ["Biology & Technology","Easy",2023,"New Curriculum","Designing bullet train noses based on kingfisher beaks is an example of:",["Bioremediation","Biomimicry","Bioinformatics","Cloning"],1,"Biomimicry imitates biological structures and processes to solve engineering problems.","G11 Bio (New) U1"],
    ["Biology & Technology","Medium",2023,"New Curriculum","Which field combines computer science and statistics to store and analyze DNA and protein sequences?",["Bioinformatics","Taxonomy","Histology","Ethology"],0,"Bioinformatics uses computational tools to manage and interpret biological data.","G11 Bio (New) U1"],
    ["Applications of Biology","Medium",2023,"New Curriculum","Using specific bacteria or fungi to break down oil spills and toxic soil pollutants is called:",["Eutrophication","Bioremediation","Pasteurization","Biomagnification"],1,"Bioremediation harnesses microbial metabolism to detoxify polluted environments.","G12 Bio (New) U1"],
    ["Applications of Biology","Hard",2023,"New Curriculum","In genetic engineering, which enzymes act as molecular scissors to cut DNA at specific recognition sequences?",["Ligases","Restriction endonucleases","Transcriptases","Polymerases"],1,"Restriction enzymes cleave DNA at palindromic sites, often creating sticky ends.","G12 Bio (New) U1"],
    ["Applications of Biology","Medium",2023,"New Curriculum","Which traditional Ethiopian fermented food relies on lactic acid bacteria and yeast acting on teff flour?",["Injera","Raw honey","Butter oil","Roasted barley"],0,"Natural fermentation of teff batter by yeasts and lactic acid bacteria produces injera.","G12 Bio (New) U1"],
    ["Applications of Biology","Hard",2023,"New Curriculum","During PCR (Polymerase Chain Reaction), why is Taq polymerase preferred over human DNA polymerase?",["It works without primers","It resists denaturation at ~95 °C","It synthesizes RNA","It cuts double-stranded DNA"],1,"Isolated from Thermus aquaticus, Taq polymerase stays active during high-heat denaturation steps.","G12 Bio (New) U1"],
    ["Animals","Easy",2023,"New Curriculum","Which phylum includes jointed-legged invertebrates with chitinous exoskeletons such as insects and spiders?",["Mollusca","Annelida","Arthropoda","Cnidaria"],2,"Arthropods are defined by segmented bodies, jointed appendages, and chitin exoskeletons.","G11 Bio (New) U2"],
    ["Animals","Medium",2023,"New Curriculum","Which vertebrate class has a three-chambered heart, moist permeable skin, and undergoes metamorphosis?",["Reptilia","Amphibia","Aves","Mammalia"],1,"Amphibians (e.g., frogs) breathe via skin/lungs, have 3 heart chambers, and metamorphose.","G11 Bio (New) U2"],
    ["Animals","Medium",2023,"New Curriculum","Honeybees performing a waggle dance to tell hive mates the direction and distance to flowers exhibit:",["Habituation","Imprinting","Social communication behavior","Classical conditioning"],2,"The waggle dance encodes angle relative to the sun and distance to nectar sources.","G11 Bio (New) U2"],
    ["Animals","Hard",2023,"New Curriculum","Which type of learning occurs when an animal stops responding to a repeated harmless stimulus?",["Habituation","Insight learning","Operant conditioning","Fixed action pattern"],0,"Habituation conserves energy by filtering out irrelevant, recurring stimuli.","G11 Bio (New) U2"],
    ["Enzymes","Medium",2023,"New Curriculum","What is the non-protein organic molecule (such as NAD+ or a vitamin derivative) that assists enzyme catalysis?",["Apoenzyme","Coenzyme","Substrate","Zymogen"],1,"Coenzymes are organic cofactors that transfer chemical groups or electrons during catalysis.","G11 Bio (New) U3"],
    ["Enzymes","Hard",2023,"New Curriculum","In feedback inhibition of a metabolic pathway, the final end-product typically:",["Activates the first enzyme","Inhibits an early allosteric enzyme","Destroys all substrates","Increases cell temperature"],1,"End-product binding to an allosteric site prevents wasteful overproduction.","G11 Bio (New) U3"],
    ["Enzymes","Medium",2023,"New Curriculum","Which industrial enzyme is added to biological washing powders to digest blood and egg stains?",["Amylase","Protease","Cellulase","Sucrase"],1,"Proteases hydrolyze insoluble protein stains into soluble amino acids and peptides.","G11 Bio (New) U3"],
    ["Genetics","Medium",2023,"New Curriculum","A red-flowered snapdragon crossed with a white-flowered plant yields all pink offspring. This demonstrates:",["Codominance","Incomplete dominance","Epistasis","Sex-linked inheritance"],1,"Neither allele is completely dominant, producing an intermediate blended phenotype.","G11 Bio (New) U4"],
    ["Genetics","Hard",2023,"New Curriculum","A woman who is a carrier for X-linked hemophilia (XᴴXʰ) marries a normal man (XᴴY). What fraction of their sons will have hemophilia?",["0%","25%","50%","100%"],2,"Sons inherit Y from their father and either Xᴴ or Xʰ from their mother (50% chance).","G11 Bio (New) U4"],
    ["Genetics","Hard",2023,"New Curriculum","A point mutation that changes an amino acid codon into a stop codon (UAA, UAG, or UGA) is called a:",["Silent mutation","Missense mutation","Nonsense mutation","Frameshift insertion"],2,"Nonsense mutations prematurely terminate translation, producing a truncated protein.","G11 Bio (New) U4"],
    ["Human Body Systems","Medium",2023,"New Curriculum","Which heart valve prevents backflow of blood from the left ventricle into the left atrium?",["Tricuspid valve","Bicuspid (mitral) valve","Pulmonary semilunar valve","Aortic valve"],1,"The mitral (bicuspid) valve separates the left atrium and left ventricle.","G11 Bio (New) U5"],
    ["Human Body Systems","Medium",2023,"New Curriculum","Which hormone secreted by the posterior pituitary increases water reabsorption in kidney collecting ducts?",["ADH (vasopressin)","Aldosterone","Calcitonin","Oxytocin"],0,"Antidiuretic hormone (ADH) increases aquaporin channels to produce concentrated urine.","G11 Bio (New) U5"],
    ["Population & Resources","Easy",2023,"New Curriculum","The maximum population size an environment can sustainably support over time is its:",["Biotic potential","Carrying capacity (K)","Ecological niche","Doubling time"],1,"Carrying capacity (K) reflects limits imposed by food, water, space, and predation.","G11 Bio (New) U6"],
    ["Population & Resources","Medium",2023,"New Curriculum","Which Ethiopian endemic mammal is critically endangered and lives mainly in the Bale and Simien Mountains?",["African lion","Ethiopian wolf","Spotted hyena","Nile crocodile"],1,"Canis simensis (Ethiopian wolf) is endemic to Ethiopia's Afroalpine highlands.","G11 Bio (New) U6"],
    ["Microorganisms","Easy",2023,"New Curriculum","Why are viruses NOT classified as living cellular organisms?",["They lack genetic material","They cannot reproduce independently outside a host cell","They have cell walls of chitin","They perform photosynthesis"],1,"Viruses are obligate intracellular parasites lacking ribosomes and independent metabolism.","G12 Bio (New) U2"],
    ["Microorganisms","Medium",2023,"New Curriculum","Which group of microorganisms causes malaria and is transmitted by female Anopheles mosquitoes?",["Bacteria","Viruses","Protozoa (Plasmodium)","Fungi"],2,"Plasmodium species are parasitic protozoans transmitted via mosquito bites.","G12 Bio (New) U2"],
    ["Microorganisms","Medium",2023,"New Curriculum","Which bacterium converts atmospheric nitrogen (N₂) into ammonia inside legume root nodules?",["Escherichia coli","Rhizobium","Streptococcus","Mycobacterium"],1,"Symbiotic Rhizobium fixes N₂ into usable ammonium for leguminous plants.","G12 Bio (New) U2"],
    ["Energy Transformation","Hard",2023,"New Curriculum","C4 plants (such as maize and sugarcane) minimize photorespiration by initially fixing CO₂ into a 4-carbon compound using:",["RuBisCO in mesophyll","PEP carboxylase in mesophyll","ATP synthase in bundle sheath","Catalase in stomata"],1,"PEP carboxylase has high CO₂ affinity and no affinity for O₂, concentrating CO₂ for RuBisCO.","G12 Bio (New) U3"],
    ["Energy Transformation","Medium",2023,"New Curriculum","During intense exercise when oxygen is scarce, human skeletal muscle cells convert pyruvate into:",["Ethanol and CO₂","Lactic acid","Acetyl-CoA","Glucose"],1,"Lactic acid fermentation regenerates NAD+ so glycolysis can continue producing ATP.","G12 Bio (New) U3"],
    ["Evolution","Medium",2023,"New Curriculum","Which hominid fossil discovered in Afar, Ethiopia (1974) belongs to Australopithecus afarensis?",["Ardi","Lucy (Dinkinesh)","Homo erectus","Neanderthal"],1,"Lucy (AL 288-1), dated ~3.2 million years old, showed early bipedalism.","G12 Bio (New) U4"],
    ["Evolution","Hard",2023,"New Curriculum","When a physical barrier splits a population into two isolated groups that evolve into distinct species, it is:",["Sympatric speciation","Allopatric speciation","Artificial selection","Genetic drift"],1,"Geographic isolation halts gene flow, allowing independent divergence (allopatric speciation).","G12 Bio (New) U4"],
    ["Nervous System","Medium",2023,"New Curriculum","During an action potential, rapid depolarization of the axon membrane is caused by the opening of:",["Voltage-gated Na+ channels","Voltage-gated K+ channels","Chloride pumps","Calcium vesicles"],0,"Influx of Na+ flips the membrane potential from about −70 mV toward +30 mV.","G12 Bio (New) U5"],
    ["Climate Change","Easy",2023,"New Curriculum","Which human-emitted greenhouse gas is the primary driver of current global warming?",["Nitrogen (N₂)","Carbon dioxide (CO₂)","Argon (Ar)","Oxygen (O₂)"],1,"Fossil fuel burning and deforestation sharply raise atmospheric CO₂, trapping infrared heat.","G12 Bio (New) U6"],
    ["Climate Change","Medium",2023,"New Curriculum","Large-scale afforestation initiatives like Ethiopia's Green Legacy mitigate climate change primarily by:",["Increasing albedo of oceans","Acting as carbon sinks via photosynthesis","Releasing stratospheric ozone","Replacing nitrogen fixation"],1,"Growing trees absorb atmospheric CO₂ and store carbon in woody biomass and soils.","G12 Bio (New) U6"]
  ]),

  // ---------- MATHEMATICS (50: 20 Old Exam + 30 New Curriculum) ----------
  ...expandBank("Mathematics", "math", [
    ["Calculus","Easy",2015,"Old Exam","What is f'(x) if f(x) = 3x⁴ − 5x² + 7?",["12x³ − 10x","12x³ − 5x","3x³ − 10x","12x⁴ − 10x²"],0,"Using the power rule: 4(3x³) − 2(5x) + 0 = 12x³ − 10x.","EUEE 2015 / G12 Math U2"],
    ["Logarithms","Medium",2015,"Old Exam","Solve for x: log₂(x − 1) = 3.",["7","8","9","10"],2,"x − 1 = 2³ = 8, therefore x = 9.","EUEE 2015 / G10 Math U2"],
    ["Combinatorics","Easy",2015,"Old Exam","In how many distinct ways can all letters of the word 'MATH' be arranged?",["12","24","16","4"],1,"4 distinct letters have 4! = 4×3×2×1 = 24 permutations.","EUEE 2015 / G11 Math U8"],
    ["Functions","Medium",2015,"Old Exam","What is the inverse function f⁻¹(x) of f(x) = 2x − 6?",["(x + 6)/2","(x − 6)/2","2x + 6","x/2 − 3"],0,"Set y = 2x − 6 ⇒ 2x = y + 6 ⇒ x = (y + 6)/2.","EUEE 2015 / G11 Math U1"],
    ["Polynomials","Medium",2015,"Old Exam","What is the remainder when P(x) = x³ − 2x² + 4x − 5 is divided by (x − 2)?",["−1","3","5","7"],1,"By the Remainder Theorem, P(2) = 8 − 8 + 8 − 5 = 3.","EUEE 2015 / G10 Math U1"],
    ["Limits","Medium",2016,"Old Exam","Evaluate lim(x → 2) [ (x² − 4) / (x − 2) ].",["0","2","4","Does not exist"],2,"Factor numerator: (x − 2)(x + 2)/(x − 2) = x + 2 → 4 as x → 2.","EUEE 2016 / G12 Math U2"],
    ["Calculus","Easy",2016,"Old Exam","Evaluate ∫ (4x³ + 2x) dx.",["x⁴ + x² + C","4x⁴ + 2x² + C","12x² + 2 + C","x⁴ + 2x² + C"],0,"Term-by-term integration: (4/4)x⁴ + (2/2)x² + C = x⁴ + x² + C.","EUEE 2016 / G12 Math U2"],
    ["Trigonometry","Easy",2016,"Old Exam","What is the exact value of sin(30°) + cos(60°)?",["1","√3","1/2","0"],0,"sin(30°) = 1/2 and cos(60°) = 1/2, so their sum is 1.","EUEE 2016 / G10 Math U4"],
    ["Sequences & Series","Medium",2016,"Old Exam","Find the sum to infinity of the geometric series 8 + 4 + 2 + 1 + ...",["12","14","16","20"],2,"a₁ = 8, r = 1/2. S∞ = a₁/(1 − r) = 8 / (1/2) = 16.","EUEE 2016 / G12 Math U1"],
    ["Vectors","Medium",2016,"Old Exam","If u = (2, −3) and v = (4, 1), what is the dot product u · v?",["5","11","−5","8"],0,"u · v = (2)(4) + (−3)(1) = 8 − 3 = 5.","EUEE 2016 / G11 Math U5"],
    ["Matrices","Easy",2017,"Old Exam","Find the determinant of the 2×2 matrix [[3, 2], [5, 4]].",["22","2","−2","12"],1,"det = (3)(4) − (2)(5) = 12 − 10 = 2.","EUEE 2017 / G11 Math U4"],
    ["Coordinate Geometry","Easy",2017,"Old Exam","What is the distance between A(1, 2) and B(4, 6)?",["4","5","6","7"],1,"d = √((4−1)² + (6−2)²) = √(9 + 16) = 5.","EUEE 2017 / G10 Math U5"],
    ["Coordinate Geometry","Hard",2017,"Old Exam","What is the slope of a line perpendicular to y = 2x − 5?",["2","−2","1/2","−1/2"],3,"Perpendicular slopes satisfy m₁m₂ = −1, so m₂ = −1/2.","EUEE 2017 / G10 Math U5"],
    ["Calculus","Hard",2017,"Old Exam","Evaluate the definite integral ∫₀² (3x²) dx.",["4","6","8","12"],2,"Antiderivative is x³. Evaluate [x³]₀² = 2³ − 0³ = 8.","EUEE 2017 / G12 Math U2"],
    ["Rational Functions","Medium",2017,"Old Exam","What is the horizontal asymptote of f(x) = (6x² + 1) / (2x² − 5)?",["y = 0","y = 3","y = 6","y = −1/5"],1,"Degrees are equal, so the asymptote is the ratio of leading coefficients: 6/2 = 3.","EUEE 2017 / G11 Math U2"],
    ["Sequences & Series","Medium",2018,"Old Exam","Find the sum of the first 10 terms of the arithmetic sequence 2, 5, 8, 11, ...",["135","145","150","155"],3,"S₁₀ = (10/2)[2(2) + 9(3)] = 5(4 + 27) = 155.","EUEE 2018 / G12 Math U1"],
    ["Probability","Medium",2018,"Old Exam","A fair six-sided die is rolled once. What is the probability of rolling a prime number?",["1/3","1/2","2/3","1/6"],1,"Prime faces are {2, 3, 5} (1 is not prime), so P = 3/6 = 1/2.","EUEE 2018 / G11 Math U8"],
    ["Calculus","Hard",2018,"Old Exam","Find the x-coordinate of the local minimum of f(x) = x² − 8x + 15.",["x = 4","x = −4","x = 8","x = 2"],0,"f'(x) = 2x − 8 = 0 ⇒ x = 4; f''(4) = 2 > 0 confirms a minimum.","EUEE 2018 / G12 Math U2"],
    ["Limits","Hard",2018,"Old Exam","Evaluate lim(x → 0) [ sin(5x) / x ].",["0","1","5","1/5"],2,"Rewrite as 5·[sin(5x)/(5x)] → 5 × 1 = 5.","EUEE 2018 / G12 Math U2"],
    ["Matrices","Hard",2018,"Old Exam","For what value of k is the matrix [[k, 4], [3, 6]] singular (non-invertible)?",["k = 1","k = 2","k = 3","k = 8"],1,"Singular means det = 0: 6k − 12 = 0 ⇒ k = 2.","EUEE 2018 / G11 Math U4"],

    ["Functions","Easy",2023,"New Curriculum","If f(x) = x + 3 and g(x) = x², what is the composite function (g ∘ f)(2)?",["7","25","13","10"],1,"f(2) = 5, then g(5) = 5² = 25.","G11 Math (New) U1"],
    ["Functions","Medium",2023,"New Curriculum","Which of the following functions is one-to-one (injective) on all real numbers?",["f(x) = x²","f(x) = |x|","f(x) = 3x − 1","f(x) = cos(x)"],2,"f(x) = 3x − 1 is strictly increasing and passes the horizontal line test.","G11 Math (New) U1"],
    ["Rational Functions","Medium",2023,"New Curriculum","What are the vertical asymptotes of f(x) = (x + 1) / (x² − 9)?",["x = 3 only","x = 3 and x = −3","x = −1","x = 9"],1,"Denominator x² − 9 = (x−3)(x+3) = 0 at x = ±3 (neither cancels the numerator).","G11 Math (New) U2"],
    ["Rational Functions","Hard",2023,"New Curriculum","Find the oblique (slant) asymptote of f(x) = (x² + 2x + 5) / x.",["y = x","y = x + 2","y = 2x + 5","y = 5"],1,"Divide by x: f(x) = x + 2 + 5/x; as |x| → ∞, 5/x → 0 leaving y = x + 2.","G11 Math (New) U2"],
    ["Matrices","Medium",2023,"New Curriculum","If A is a 2×3 matrix and B is a 3×4 matrix, what is the order (dimension) of the product AB?",["2 × 4","3 × 3","4 × 2","Undefined"],0,"Inner dimensions match (3 = 3), so the product takes outer dimensions 2 × 4.","G11 Math (New) U3"],
    ["Matrices","Medium",2023,"New Curriculum","What is the inverse of the 2×2 matrix A = [[2, 1], [1, 1]]?",["[[1, −1], [−1, 2]]","[[2, −1], [−1, 1]]","[[1, 1], [1, 2]]","[[−1, 1], [1, −2]]"],0,"det(A) = 2−1 = 1; swap diagonal and negate off-diagonal: [[1, −1], [−1, 2]].","G11 Math (New) U3"],
    ["Determinants","Hard",2023,"New Curriculum","Using Cramer's Rule for 2x + y = 5 and x − y = 1, what is the value of x?",["1","2","3","4"],1,"D = −2−1 = −3; Dx = det([[5,1],[1,−1]]) = −6; x = Dx/D = 2.","G11 Math (New) U4"],
    ["Determinants","Medium",2023,"New Curriculum","If a 3×3 matrix has two identical rows, what is its determinant?",["1","−1","0","3"],2,"Any matrix with two equal or proportional rows has determinant 0.","G11 Math (New) U4"],
    ["Vectors","Medium",2023,"New Curriculum","Find the magnitude of the 3D vector v = (2, −1, 2).",["3","5","√5","9"],0,"|v| = √(2² + (−1)² + 2²) = √(4 + 1 + 4) = √9 = 3.","G11 Math (New) U5"],
    ["Vectors","Hard",2023,"New Curriculum","Find the cross product i × j in standard 3D unit vectors.",["0","k","−k","1"],1,"By the right-hand rule for orthonormal basis vectors, i × j = k.","G11 Math (New) U5"],
    ["Transformations","Easy",2023,"New Curriculum","What is the image of point P(3, −2) under translation by vector T = (−1, 5)?",["(2, 3)","(4, −7)","(−3, −10)","(2, −7)"],0,"Add components: (3 + (−1), −2 + 5) = (2, 3).","G11 Math (New) U6"],
    ["Transformations","Medium",2023,"New Curriculum","What is the image of point (4, 1) after reflection across the line y = x?",["(−4, 1)","(4, −1)","(1, 4)","(−1, −4)"],2,"Reflecting across y = x swaps coordinates: (x, y) → (y, x) = (1, 4).","G11 Math (New) U6"],
    ["Transformations","Hard",2023,"New Curriculum","Point (2, 3) is rotated 90° counterclockwise about the origin. What are its new coordinates?",["(3, −2)","(−3, 2)","(−2, −3)","(3, 2)"],1,"A 90° counterclockwise rotation maps (x, y) → (−y, x) = (−3, 2).","G11 Math (New) U6"],
    ["Statistics","Easy",2023,"New Curriculum","For the dataset {4, 6, 8, 10, 12}, what is the population variance?",["4","6","8","10"],2,"Mean = 8; squared deviations = {16, 4, 0, 4, 16}; variance = 40/5 = 8.","G11 Math (New) U7"],
    ["Statistics","Medium",2023,"New Curriculum","If every value in a dataset is increased by 10, how does the standard deviation change?",["Increases by 10","Multiplies by 10","Remains unchanged","Increases by 100"],2,"Adding a constant shifts all values equally without changing their spread.","G11 Math (New) U7"],
    ["Probability","Medium",2023,"New Curriculum","If P(A) = 0.5, P(B) = 0.4, and A and B are independent, what is P(A ∩ B)?",["0.9","0.2","0.1","0.45"],1,"For independent events, P(A ∩ B) = P(A)·P(B) = 0.5 × 0.4 = 0.2.","G11 Math (New) U8"],
    ["Probability","Hard",2023,"New Curriculum","How many ways can a committee of 3 students be chosen from 6 students?",["18","20","120","720"],1,"Order does not matter: C(6, 3) = 6! / (3!·3!) = (6×5×4)/6 = 20.","G11 Math (New) U8"],
    ["Sequences & Series","Medium",2023,"New Curriculum","What is the 6th term of the geometric sequence 3, 6, 12, ...?",["48","96","192","36"],1,"a₆ = a₁·r⁵ = 3 × 2⁵ = 3 × 32 = 96.","G12 Math (New) U1"],
    ["Sequences & Series","Hard",2023,"New Curriculum","Evaluate the sigma sum ∑ (from k = 1 to 5) of (2k + 1).",["25","30","35","40"],2,"Terms are 3 + 5 + 7 + 9 + 11 = 35.","G12 Math (New) U1"],
    ["Calculus","Medium",2023,"New Curriculum","Find the derivative of f(x) = e^(3x).",["3e^(3x)","e^(3x)","3xe^(3x−1)","(1/3)e^(3x)"],0,"By the chain rule, d/dx(e^(3x)) = e^(3x) · 3 = 3e^(3x).","G12 Math (New) U2"],
    ["Calculus","Hard",2023,"New Curriculum","What is the derivative of y = ln(x² + 1)?",["1 / (x² + 1)","2x / (x² + 1)","2x · ln(x² + 1)","2 / (x² + 1)"],1,"Using chain rule: d/dx[ln(u)] = u'/u = 2x / (x² + 1).","G12 Math (New) U2"],
    ["Calculus","Hard",2023,"New Curriculum","Find the area bounded by y = 2x, the x-axis, and x = 4.",["8","12","16","32"],2,"Area = ∫₀⁴ 2x dx = [x²]₀⁴ = 16 (also a triangle ½ × 4 × 8 = 16).","G12 Math (New) U2"],
    ["Statistics","Medium",2023,"New Curriculum","In a dataset with Q₁ = 20 and Q₃ = 44, what is the interquartile range (IQR)?",["12","24","32","64"],1,"IQR = Q₃ − Q₁ = 44 − 20 = 24.","G12 Math (New) U3"],
    ["Statistics","Medium",2023,"New Curriculum","Which measure compares relative dispersion of two datasets with different means and units?",["Range","Variance","Coefficient of variation","Median"],2,"CV = (standard deviation / mean) × 100% is dimensionless for comparing relative spread.","G12 Math (New) U3"],
    ["Linear Programming","Medium",2023,"New Curriculum","Maximize Z = 3x + 5y subject to corner points (0,0), (4,0), (2,3), and (0,4). What is max Z?",["12","20","21","24"],2,"Evaluate Z: (0,0)→0, (4,0)→12, (2,3)→6+15=21, (0,4)→20. Maximum is 21.","G12 Math (New) U4"],
    ["Linear Programming","Easy",2023,"New Curriculum","In a linear programming problem, the optimal value of the objective function always occurs at:",["The origin only","A corner (vertex) of the feasible region","Outside the constraints","The midpoint of an axis"],1,"By the Fundamental Theorem of Linear Programming, optima lie at vertices of the feasible region.","G12 Math (New) U4"],
    ["Linear Programming","Hard",2023,"New Curriculum","Which inequality defines the region on or below the line x + 2y = 6?",["x + 2y ≥ 6","x + 2y ≤ 6","2x + y ≤ 6","x + 2y > 6"],1,"Testing origin (0,0): 0 + 0 ≤ 6 is true, so the region below/on the line is x + 2y ≤ 6.","G12 Math (New) U4"],
    ["Business Mathematics","Easy",2023,"New Curriculum","A trader buys an item for 400 ETB and sells it at a 25% markup. What is the selling price?",["425 ETB","480 ETB","500 ETB","525 ETB"],2,"Markup = 0.25 × 400 = 100 ETB; Selling price = 400 + 100 = 500 ETB.","G12 Math (New) U5"],
    ["Business Mathematics","Medium",2023,"New Curriculum","10,000 ETB is invested at 10% annual compound interest for 2 years. What is the total amount?",["12,000 ETB","12,100 ETB","11,000 ETB","12,500 ETB"],1,"A = P(1 + r)ⁿ = 10,000(1.1)² = 10,000 × 1.21 = 12,100 ETB.","G12 Math (New) U5"],
    ["Business Mathematics","Medium",2023,"New Curriculum","A machine costing 50,000 ETB has a 5-year useful life and 5,000 ETB salvage value. What is its annual straight-line depreciation?",["9,000 ETB","10,000 ETB","11,000 ETB","8,000 ETB"],0,"Annual depreciation = (50,000 − 5,000) / 5 = 45,000 / 5 = 9,000 ETB.","G12 Math (New) U5"]
  ]),

  // ---------- PHYSICS (50: 20 Old Exam + 30 New Curriculum) ----------
  ...expandBank("Physics", "phy", [
    ["Dynamics","Easy",2015,"Old Exam","A 4 kg block accelerates at 3 m/s² on a frictionless surface. What is the net force?",["7 N","12 N","1.33 N","0.75 N"],1,"F = ma = 4 kg × 3 m/s² = 12 N.","EUEE 2015 / G11 Phy U4"],
    ["Kinematics","Medium",2015,"Old Exam","A stone is dropped from rest and falls freely for 3 s (g = 10 m/s²). How far does it fall?",["30 m","45 m","60 m","90 m"],1,"h = ½gt² = ½(10)(3²) = 45 m.","EUEE 2015 / G11 Phy U3"],
    ["Dynamics","Easy",2015,"Old Exam","Which law explains why passengers lurch forward when a moving bus brakes suddenly?",["Newton's First Law","Newton's Third Law","Hooke's Law","Pascal's Law"],0,"Inertia keeps the passengers' bodies moving forward until a force slows them.","EUEE 2015 / G11 Phy U4"],
    ["Vectors","Medium",2015,"Old Exam","Two perpendicular forces of 6 N and 8 N act on an object. What is the magnitude of their resultant?",["14 N","2 N","10 N","48 N"],2,"R = √(6² + 8²) = √(36 + 64) = 10 N.","EUEE 2015 / G11 Phy U2"],
    ["Momentum","Medium",2015,"Old Exam","A 2 kg cart moving at 4 m/s collides and sticks to an identical stationary 2 kg cart. What is their common velocity?",["1 m/s","2 m/s","4 m/s","8 m/s"],1,"Conservation of momentum: (2)(4) = (2 + 2)v ⇒ v = 8/4 = 2 m/s.","EUEE 2015 / G11 Phy U4"],
    ["Electricity","Medium",2016,"Old Exam","Two resistors of 6 Ω and 3 Ω are connected in parallel. What is their equivalent resistance?",["2 Ω","9 Ω","4.5 Ω","1.5 Ω"],0,"1/R = 1/6 + 1/3 = 3/6 = 1/2 ⇒ R = 2 Ω.","EUEE 2016 / G11 Phy U6"],
    ["Electrostatics","Easy",2016,"Old Exam","What is the SI unit of electric charge?",["Coulomb","Ampere","Volt","Ohm"],0,"Electric charge is measured in Coulombs (C).","EUEE 2016 / G11 Phy U6"],
    ["Electromagnetism","Hard",2016,"Old Exam","According to Faraday's Law, the magnitude of induced EMF in a coil is proportional to:",["Rate of change of magnetic flux","Total coil resistance","Static field alone","Mass of the wire"],0,"|ε| = N |ΔΦ/Δt|; only a changing magnetic flux induces an EMF.","EUEE 2016 / G12 Phy U4"],
    ["Heat & Thermodynamics","Medium",2016,"Old Exam","How much heat is required to raise 2 kg of water (c = 4200 J/kg·K) by 5 °C?",["42,000 J","21,000 J","8,400 J","4,200 J"],0,"Q = mcΔT = 2 × 4200 × 5 = 42,000 J.","EUEE 2016 / G11 Phy U5"],
    ["Circular Motion","Hard",2016,"Old Exam","A 2 kg mass moves in a circle of radius 4 m at a constant speed of 6 m/s. What is the centripetal force?",["18 N","9 N","36 N","12 N"],0,"Fc = mv²/r = (2 × 36) / 4 = 18 N.","EUEE 2016 / G12 Phy U2"],
    ["Work & Energy","Easy",2017,"Old Exam","Calculate the kinetic energy of a 2 kg ball moving at 5 m/s.",["10 J","20 J","25 J","50 J"],2,"KE = ½mv² = ½(2)(25) = 25 J.","EUEE 2017 / G11 Phy U4"],
    ["Electrostatics","Hard",2017,"Old Exam","If the distance between two point charges is doubled, the electrostatic force between them:",["Doubles","Is halved","Becomes one-fourth","Quadruples"],2,"By Coulomb's Law, F ∝ 1/r², so doubling r reduces F by 1/4.","EUEE 2017 / G11 Phy U6"],
    ["Optics","Hard",2017,"Old Exam","A converging lens has focal length 10 cm. An object is 20 cm away. Where is the image formed?",["10 cm","15 cm","20 cm","40 cm"],2,"1/v = 1/10 − 1/20 = 1/20 ⇒ v = 20 cm.","EUEE 2017 / G10 Phy U6"],
    ["Electrostatics","Medium",2017,"Old Exam","What is the electric field strength at a point where a 2 C charge experiences a force of 10 N?",["20 N/C","5 N/C","0.2 N/C","8 N/C"],1,"E = F / q = 10 N / 2 C = 5 N/C.","EUEE 2017 / G11 Phy U6"],
    ["Torque","Medium",2017,"Old Exam","A 20 N force acts perpendicularly at the end of a 0.5 m wrench. What torque is produced?",["40 N·m","10 N·m","20 N·m","5 N·m"],1,"τ = rF sin(90°) = 0.5 × 20 = 10 N·m.","EUEE 2017 / G12 Phy U2"],
    ["Waves","Easy",2018,"Old Exam","A wave has frequency 50 Hz and wavelength 4 m. What is its speed?",["12.5 m/s","54 m/s","100 m/s","200 m/s"],3,"v = fλ = 50 × 4 = 200 m/s.","EUEE 2018 / G10 Phy U5"],
    ["Work & Energy","Easy",2018,"Old Exam","How much work is done lifting a 10 kg mass vertically by 2 m (g = 10 m/s²)?",["20 J","200 J","100 J","50 J"],1,"W = mgh = 10 × 10 × 2 = 200 J.","EUEE 2018 / G11 Phy U4"],
    ["Electricity","Medium",2018,"Old Exam","What power is dissipated by a 5 Ω resistor carrying a steady current of 2 A?",["10 W","2.5 W","50 W","20 W"],3,"P = I²R = 4 × 5 = 20 W.","EUEE 2018 / G11 Phy U6"],
    ["Capacitors","Hard",2018,"Old Exam","Two 6 μF capacitors are connected in series. What is their equivalent capacitance?",["12 μF","3 μF","6 μF","1.5 μF"],1,"1/C = 1/6 + 1/6 = 2/6 ⇒ C = 3 μF.","EUEE 2018 / G11 Phy U6"],
    ["Electromagnetism","Medium",2018,"Old Exam","An ideal step-up transformer has 100 primary turns and 500 secondary turns. If Vp = 20 V, what is Vs?",["4 V","100 V","500 V","40 V"],1,"Vs/Vp = Ns/Np ⇒ Vs = 20 × (500/100) = 100 V.","EUEE 2018 / G12 Phy U4"],

    ["Physics & Society","Easy",2023,"New Curriculum","Which medical imaging technique uses strong magnetic fields and radio waves rather than ionizing X-rays?",["CT scan","MRI","Fluoroscopy","Radiotherapy"],1,"Magnetic Resonance Imaging (MRI) aligns hydrogen nuclei with magnetic fields and RF pulses.","G12 Phy (New) U1"],
    ["Physics & Society","Easy",2023,"New Curriculum","Medical ultrasound scanners create images of internal organs using:",["High-frequency sound wave reflections","Gamma rays","Infrared radiation","Ultraviolet rays"],0,"Piezoelectric probes emit >20 kHz sound waves and detect echoes from tissue boundaries.","G12 Phy (New) U1"],
    ["Physics & Society","Medium",2023,"New Curriculum","In radar and defense systems, the time delay between an emitted radio pulse and its echo determines:",["Target color","Target distance (range)","Air humidity","Magnetic polarity"],1,"Distance d = ct / 2, where c is the speed of electromagnetic waves.","G12 Phy (New) U1"],
    ["Projectile Motion","Medium",2023,"New Curriculum","A ball is launched horizontally at 15 m/s from a 20 m cliff (g = 10 m/s²). How long does it take to hit the ground?",["1 s","2 s","3 s","4 s"],1,"Vertical motion: h = ½gt² ⇒ 20 = 5t² ⇒ t² = 4 ⇒ t = 2 s.","G12 Phy (New) U2"],
    ["Projectile Motion","Medium",2023,"New Curriculum","Neglecting air resistance, at what launch angle does a projectile achieve maximum horizontal range on level ground?",["30°","45°","60°","90°"],1,"R = (v₀² sin 2θ)/g is maximized when sin(2θ) = 1, i.e., θ = 45°.","G12 Phy (New) U2"],
    ["Projectile Motion","Hard",2023,"New Curriculum","At the highest point of a projectile's parabolic path (launched at 45°), its velocity and acceleration are:",["Both zero","Perpendicular to each other","Parallel to each other","Both directed downward"],1,"At the peak, velocity is purely horizontal while gravitational acceleration points straight down.","G12 Phy (New) U2"],
    ["Rotational Motion","Medium",2023,"New Curriculum","A wheel accelerates uniformly from rest to 12 rad/s in 4 s. What is its angular acceleration?",["3 rad/s²","48 rad/s²","0.33 rad/s²","8 rad/s²"],0,"α = (ω − ω₀)/t = 12 / 4 = 3 rad/s².","G12 Phy (New) U2"],
    ["Planetary Motion","Medium",2023,"New Curriculum","According to Kepler's Third Law, the square of a planet's orbital period (T²) is proportional to:",["The cube of its semi-major axis (r³)","Its orbital mass","1/r²","Its radius r"],0,"Kepler's harmonic law states T² ∝ r³ for planets orbiting the Sun.","G12 Phy (New) U2"],
    ["Planetary Motion","Hard",2023,"New Curriculum","What is the orbital period of a geostationary communications satellite above Earth's equator?",["12 hours","24 hours","365 days","90 minutes"],1,"A geostationary satellite matches Earth's 24-hour rotation to stay fixed over one longitude.","G12 Phy (New) U2"],
    ["Heat Conduction","Easy",2023,"New Curriculum","Which mode of heat transfer requires NO material medium and carries solar energy through space?",["Conduction","Convection","Radiation","Evaporation"],2,"Thermal radiation transfers energy via electromagnetic waves through a vacuum.","G11 Phy (New) U5"],
    ["Heat & Calorimetry","Medium",2023,"New Curriculum","During melting of ice at 0 °C, absorbed heat energy goes into:",["Raising kinetic energy of molecules","Breaking intermolecular bonds (latent heat)","Increasing pressure","Creating new atoms"],1,"Latent heat of fusion changes phase at constant temperature by overcoming bond energy.","G11 Phy (New) U5"],
    ["Fluid Mechanics","Easy",2023,"New Curriculum","A hydraulic press multiplies force using an incompressible fluid based on:",["Bernoulli's Principle","Pascal's Principle","Archimedes' Principle","Boyle's Law"],1,"Pascal's Principle states pressure applied to an enclosed fluid transmits undiminished everywhere.","G12 Phy (New) U3"],
    ["Fluid Mechanics","Medium",2023,"New Curriculum","In a hydraulic lift, piston A₁ = 2 cm² has a 10 N force applied. What force is lifted by piston A₂ = 40 cm²?",["20 N","100 N","200 N","400 N"],2,"F₁/A₁ = F₂/A₂ ⇒ F₂ = 10 × (40/2) = 200 N.","G12 Phy (New) U3"],
    ["Fluid Mechanics","Medium",2023,"New Curriculum","Calculate the gauge pressure at a depth of 5 m in fresh water (ρ = 1000 kg/m³, g = 10 m/s²).",["5,000 Pa","50,000 Pa","500 Pa","100,000 Pa"],1,"P = ρgh = 1000 × 10 × 5 = 50,000 Pa.","G12 Phy (New) U3"],
    ["Fluid Mechanics","Medium",2023,"New Curriculum","According to Archimedes' Principle, the buoyant force on a submerged object equals:",["The object's total weight","The weight of the fluid displaced","The pressure at the bottom","The object's volume"],1,"Buoyant force Fb = ρ_fluid · V_displaced · g = weight of displaced fluid.","G12 Phy (New) U3"],
    ["Fluid Mechanics","Hard",2023,"New Curriculum","Water flows at 2 m/s through a pipe of area 6 cm² that narrows to 2 cm². What is the speed in the narrow section?",["0.67 m/s","4 m/s","6 m/s","12 m/s"],2,"Continuity equation A₁v₁ = A₂v₂ ⇒ v₂ = (6 × 2) / 2 = 6 m/s.","G12 Phy (New) U3"],
    ["Fluid Mechanics","Hard",2023,"New Curriculum","According to Bernoulli's Principle, where fluid speed increases along a horizontal streamline, internal fluid pressure:",["Increases","Decreases","Stays constant","Becomes infinite"],1,"P + ½ρv² = constant horizontally; higher kinetic energy per volume lowers static pressure.","G12 Phy (New) U3"],
    ["Nuclear Physics","Easy",2023,"New Curriculum","Which nuclear radiation consists of high-energy helium-4 nuclei (2 protons, 2 neutrons)?",["Alpha (α) particles","Beta (β⁻) particles","Gamma (γ) rays","Positrons"],0,"An alpha particle is identical to a ⁴₂He nucleus.","G11 Phy (New) U7"],
    ["Nuclear Physics","Medium",2023,"New Curriculum","A radioactive sample has a half-life of 4 hours. After 12 hours, how much of an 80 g sample remains?",["40 g","20 g","10 g","5 g"],2,"12 hours = 3 half-lives: 80 → 40 → 20 → 10 g.","G11 Phy (New) U7"],
    ["Nuclear Physics","Medium",2023,"New Curriculum","When a nucleus undergoes beta-minus (β⁻) decay, its atomic number (Z):",["Decreases by 2","Increases by 1","Decreases by 1","Remains unchanged"],1,"A neutron converts into a proton plus an electron (β⁻), raising Z by 1 while A stays constant.","G11 Phy (New) U7"],
    ["Nuclear Physics","Hard",2023,"New Curriculum","The energy powering the Sun and stars is released primarily by:",["Nuclear fission of uranium","Nuclear fusion of hydrogen into helium","Chemical combustion","Beta decay of carbon"],1,"High core temperatures fuse hydrogen nuclei into helium, converting mass defect into energy (E=mc²).","G11 Phy (New) U7"],
    ["Electromagnetism","Medium",2023,"New Curriculum","A straight wire of length 0.5 m carries 4 A perpendicular to a 0.2 T magnetic field. What magnetic force acts on it?",["0.4 N","4 N","1.6 N","0.1 N"],0,"F = BIL sin(90°) = 0.2 × 4 × 0.5 = 0.4 N.","G12 Phy (New) U4"],
    ["Electromagnetism","Hard",2023,"New Curriculum","Lenz's Law is a direct consequence of which fundamental conservation principle?",["Conservation of charge","Conservation of energy","Conservation of volume","Conservation of temperature"],1,"Induced current opposes the flux change causing it; otherwise energy would be created from nothing.","G12 Phy (New) U4"],
    ["Electromagnetism","Medium",2023,"New Curriculum","Why is electrical power transmitted over long distances at very high voltage?",["To increase current","To reduce I²R resistive heat losses in lines","To lower frequency","To eliminate transformers"],1,"For fixed power P = VI, high V lowers current I, drastically reducing I²R line heating.","G12 Phy (New) U4"],
    ["Electronics","Easy",2023,"New Curriculum","Adding pentavalent impurities (such as phosphorus) to pure silicon creates which type of semiconductor?",["p-type","n-type","Insulator","Superconductor"],1,"Pentavalent donor atoms contribute extra free negative electrons (n-type).","G12 Phy (New) U5"],
    ["Electronics","Easy",2023,"New Curriculum","What is the primary function of a p-n junction diode in a power supply circuit?",["Amplifying AC voltage","Rectifying AC into DC","Storing magnetic flux","Generating nuclear heat"],1,"A diode conducts easily in forward bias and blocks reverse bias, acting as a rectifier.","G12 Phy (New) U5"],
    ["Electronics","Medium",2023,"New Curriculum","When a silicon p-n junction diode is reverse-biased, the depletion layer becomes:",["Wider, blocking significant current","Narrower, conducting heavily","Zero width","Converted into metal"],0,"Reverse voltage pulls majority carriers away from the junction, widening the barrier.","G12 Phy (New) U5"],
    ["Electronics","Medium",2023,"New Curriculum","What are the three terminals of a bipolar junction transistor (BJT)?",["Anode, cathode, grid","Emitter, base, collector","Source, neutral, earth","Input, diode, ground"],1,"A small base current controls a larger current flowing between collector and emitter.","G12 Phy (New) U5"],
    ["Electronics","Easy",2023,"New Curriculum","A 2-input AND logic gate outputs HIGH (1) ONLY when:",["At least one input is 1","Both inputs are 1","Both inputs are 0","Inputs are different"],1,"Boolean AND (Y = A·B) equals 1 solely when A = 1 and B = 1.","G12 Phy (New) U5"],
    ["Electronics","Medium",2023,"New Curriculum","If inputs to a NAND gate are A = 1 and B = 1, what is the output?",["1","0","2","Undefined"],1,"AND(1,1) = 1, and the NOT inversion of NAND flips it to 0.","G12 Phy (New) U5"]
  ]),

  // ---------- CHEMISTRY (50: 20 Old Exam + 30 New Curriculum) ----------
  ...expandBank("Chemistry", "chem", [
    ["Atomic Structure","Easy",2015,"Old Exam","What is the atomic number (Z) of a neutral Carbon atom?",["4","6","12","14"],1,"Carbon has 6 protons in its nucleus, so Z = 6.","EUEE 2015 / G11 Chem U1"],
    ["Gas Laws","Easy",2015,"Old Exam","Which law states P₁V₁ = P₂V₂ for a fixed mass of gas at constant temperature?",["Boyle's Law","Charles's Law","Avogadro's Law","Dalton's Law"],0,"Boyle's Law relates inverse pressure-volume behavior at constant T.","EUEE 2015 / G11 Chem U3"],
    ["Atomic Structure","Easy",2015,"Old Exam","Which subatomic particle uniquely identifies a chemical element?",["Neutron","Electron","Proton","Positron"],2,"Every atom of a given element has the same proton count (atomic number).","EUEE 2015 / G11 Chem U1"],
    ["Chemical Bonding","Medium",2015,"Old Exam","According to VSEPR theory, what is the molecular geometry of methane (CH₄)?",["Linear","Trigonal planar","Tetrahedral","Bent"],2,"Four bonding pairs and zero lone pairs arrange tetrahedrally (109.5°).","EUEE 2015 / G11 Chem U2"],
    ["Periodic Trends","Medium",2015,"Old Exam","Across a period from left to right in the periodic table, atomic radius generally:",["Increases","Decreases","Stays constant","Drops to zero"],1,"Increasing nuclear charge pulls valence electrons closer within the same shell.","EUEE 2015 / G11 Chem U1"],
    ["Acids & Bases","Medium",2016,"Old Exam","What is the pH of a 0.001 M aqueous HCl solution?",["1","2","3","11"],2,"Strong acid HCl fully ionizes: [H⁺] = 10⁻³ M, so pH = −log(10⁻³) = 3.","EUEE 2016 / G12 Chem U1"],
    ["Redox Reactions","Medium",2016,"Old Exam","What is the oxidation number of sulfur (S) in H₂SO₄?",["+2","+4","−2","+6"],3,"2(+1) + S + 4(−2) = 0 ⇒ S = +6.","EUEE 2016 / G12 Chem U2"],
    ["Chemical Equilibrium","Hard",2016,"Old Exam","For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), increasing total pressure shifts equilibrium:",["Right toward NH₃","Left toward N₂ and H₂","No shift","Halts both reactions"],0,"Higher pressure favors the side with fewer gas moles (4 moles → 2 moles).","EUEE 2016 / G11 Chem U5"],
    ["Quantum Numbers","Hard",2016,"Old Exam","What is the maximum number of electrons that can occupy the n = 3 principal energy shell?",["8","18","32","6"],1,"Maximum electrons = 2n² = 2(3²) = 18.","EUEE 2016 / G11 Chem U1"],
    ["Chemical Kinetics","Medium",2016,"Old Exam","How does a catalyst increase the rate of a chemical reaction?",["Raises enthalpy change ΔH","Provides a pathway with lower activation energy","Consumes the products","Increases equilibrium constant K"],1,"A catalyst lowers activation energy Ea without being consumed.","EUEE 2016 / G11 Chem U4"],
    ["Stoichiometry","Easy",2017,"Old Exam","How many moles are in 36 g of pure water (H₂O, molar mass = 18 g/mol)?",["2.0 mol","0.5 mol","1.5 mol","18.0 mol"],0,"n = mass / molar mass = 36 / 18 = 2.0 mol.","EUEE 2017 / G10 Chem U1"],
    ["Organic Chemistry","Easy",2017,"Old Exam","Which functional group characterizes all simple alcohols?",["Carbonyl (−C=O)","Carboxyl (−COOH)","Hydroxyl (−OH)","Amino (−NH₂)"],2,"Alcohols contain a hydroxyl (−OH) group attached to a saturated carbon.","EUEE 2017 / G11 Chem U6"],
    ["Solutions","Medium",2017,"Old Exam","What is the molarity of 0.5 mol NaCl dissolved in 250 mL of solution?",["0.5 M","2.0 M","1.25 M","4.0 M"],1,"250 mL = 0.25 L; M = 0.5 / 0.25 = 2.0 M.","EUEE 2017 / G10 Chem U2"],
    ["Chemical Bonding","Medium",2017,"Old Exam","Which intermolecular force explains the unusually high boiling point of water?",["London dispersion only","Hydrogen bonding","Metallic bonding","Ionic lattice"],1,"Strong hydrogen bonds form between H and electronegative O atoms of neighboring H₂O molecules.","EUEE 2017 / G11 Chem U2"],
    ["Acids & Bases","Hard",2017,"Old Exam","According to Brønsted-Lowry theory, what is the conjugate base of HSO₄⁻?",["H₂SO₄","SO₄²⁻","OH⁻","H₃O⁺"],1,"Removing one proton (H⁺) from HSO₄⁻ leaves SO₄²⁻.","EUEE 2017 / G12 Chem U1"],
    ["Chemical Bonding","Easy",2018,"Old Exam","Which bond forms when two nonmetal atoms share electron pairs?",["Ionic bond","Covalent bond","Metallic bond","Electrostatic ion bond"],1,"Nonmetals share valence electron pairs to form covalent bonds.","EUEE 2018 / G11 Chem U2"],
    ["Atomic Structure","Medium",2018,"Old Exam","What is the ground-state electron configuration of Sodium (Na, Z = 11)?",["1s² 2s² 2p⁶ 3p¹","1s² 2s² 2p⁶ 3s¹","1s² 2s² 2p⁵ 3s²","1s² 2s² 2p⁶ 3s²"],1,"11 electrons fill orbitals as 1s² 2s² 2p⁶ 3s¹.","EUEE 2018 / G11 Chem U1"],
    ["Electrochemistry","Hard",2018,"Old Exam","In any galvanic (voltaic) cell, oxidation ALWAYS occurs at the:",["Anode","Cathode","Salt bridge","Voltmeter"],0,"Oxidation (loss of electrons) always takes place at the anode ('An Ox, Red Cat').","EUEE 2018 / G12 Chem U2"],
    ["Chemical Equilibrium","Hard",2018,"Old Exam","If Kc is very large (e.g., Kc = 10⁸), at equilibrium the reaction mixture contains mostly:",["Reactants","Products","Equal amounts","Catalyst"],1,"Kc = [Products]/[Reactants]; a very large Kc means products heavily dominate.","EUEE 2018 / G11 Chem U5"],
    ["Gas Laws","Medium",2018,"Old Exam","What volume does 1 mole of an ideal gas occupy at STP (0 °C and 1 atm)?",["11.2 L","22.4 L","44.8 L","1.0 L"],1,"Standard molar volume of an ideal gas at 273.15 K and 1 atm is 22.4 L.","EUEE 2018 / G11 Chem U3"],

    ["Atomic Structure","Medium",2023,"New Curriculum","Which principle states that no two electrons in an atom can share the same set of four quantum numbers?",["Hund's Rule","Pauli Exclusion Principle","Aufbau Principle","Heisenberg Principle"],1,"Pauli's Exclusion Principle limits each orbital to two electrons of opposite spins.","G11 Chem (New) U1"],
    ["Chemical Bonding","Medium",2023,"New Curriculum","What type of hybridization does the carbon atom have in ethene (C₂H₄)?",["sp","sp²","sp³","sp³d"],1,"Each carbon in ethene forms 3 sigma bonds and 1 pi bond, requiring sp² hybridization.","G11 Chem (New) U2"],
    ["States of Matter","Medium",2023,"New Curriculum","According to Graham's Law, which gas effuses fastest at the same temperature?",["O₂ (32 g/mol)","CO₂ (44 g/mol)","CH₄ (16 g/mol)","N₂ (28 g/mol)"],2,"Rate ∝ 1/√M; CH₄ has the lowest molar mass so it effuses fastest.","G11 Chem (New) U3"],
    ["Chemical Kinetics","Hard",2023,"New Curriculum","For the rate law Rate = k[A]²[B], if [A] is doubled while [B] stays constant, the reaction rate:",["Doubles","Triples","Quadruples","Stays the same"],2,"Second order in A: (2)² = 4 times faster.","G11 Chem (New) U4"],
    ["Chemical Kinetics","Medium",2023,"New Curriculum","What is the overall reaction order for Rate = k[NO]²[O₂]?",["1","2","3","4"],2,"Overall order is the sum of exponents: 2 + 1 = 3.","G11 Chem (New) U4"],
    ["Chemical Equilibrium","Hard",2023,"New Curriculum","For an exothermic equilibrium reaction, increasing temperature causes Kc to:",["Increase","Decrease","Remain unchanged","Double"],1,"Added heat shifts an exothermic reaction left toward reactants, lowering Kc.","G11 Chem (New) U5"],
    ["Oxygen Organics","Easy",2023,"New Curriculum","Which organic class has the general formula R−O−R'?",["Ester","Ether","Ketone","Aldehyde"],1,"Ethers feature an oxygen atom bridged between two alkyl or aryl groups.","G11 Chem (New) U6"],
    ["Oxygen Organics","Medium",2023,"New Curriculum","Reacting a carboxylic acid with an alcohol in the presence of an acid catalyst produces:",["An aldehyde and hydrogen","An ester and water","A ketone and CO₂","An alkane"],1,"Fischer esterification combines RCOOH + R'OH ⇌ RCOOR' + H₂O.","G11 Chem (New) U6"],
    ["Oxygen Organics","Medium",2023,"New Curriculum","Mild oxidation of a secondary alcohol (e.g., propan-2-ol) yields a:",["Aldehyde","Ketone","Carboxylic acid","Alkene"],1,"Primary alcohols oxidize to aldehydes/acids; secondary alcohols oxidize to ketones.","G11 Chem (New) U6"],
    ["Oxygen Organics","Hard",2023,"New Curriculum","Which chemical reagent distinguishes an aldehyde from a ketone by forming a silver mirror?",["Tollens' reagent","Bromine water","Litmus paper","Sodium chloride"],0,"Aldehydes reduce ammoniacal Ag⁺ in Tollens' reagent to metallic silver; ketones do not.","G11 Chem (New) U6"],
    ["Oxygen Organics","Medium",2023,"New Curriculum","Alkaline hydrolysis of fats or vegetable oils with NaOH to manufacture soap is called:",["Fermentation","Saponification","Hydrogenation","Cracking"],1,"Saponification splits triglycerides into glycerol and sodium salts of fatty acids (soap).","G11 Chem (New) U6"],
    ["Acid-Base Equilibria","Medium",2023,"New Curriculum","A buffer solution resists sharp changes in pH because it contains:",["A strong acid and strong base","A weak acid and its conjugate base (or weak base + conjugate acid)","Pure distilled water","Only neutral salts"],1,"Both weak acid and conjugate base neutralize small additions of OH⁻ or H⁺.","G12 Chem (New) U1"],
    ["Acid-Base Equilibria","Hard",2023,"New Curriculum","If a solution at 25 °C has pOH = 4, what is its pH?",["4","7","10","14"],2,"At 25 °C, pH + pOH = 14, so pH = 14 − 4 = 10.","G12 Chem (New) U1"],
    ["Acid-Base Equilibria","Medium",2023,"New Curriculum","At the equivalence point of a weak acid titrated with a strong base (e.g., CH₃COOH + NaOH), the pH is:",["Less than 7","Exactly 7","Greater than 7","Equal to 0"],2,"Hydrolysis of the conjugate base (CH₃COO⁻) produces OH⁻, making the solution basic (pH > 7).","G12 Chem (New) U1"],
    ["Electrochemistry","Medium",2023,"New Curriculum","Given E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = −0.76 V, what is E°cell for a Zn–Cu Daniell cell?",["+0.42 V","+1.10 V","−1.10 V","−0.42 V"],1,"E°cell = E°cathode − E°anode = 0.34 − (−0.76) = +1.10 V.","G12 Chem (New) U2"],
    ["Electrochemistry","Hard",2023,"New Curriculum","During electrolysis of molten NaCl using inert electrodes, what forms at the cathode?",["Chlorine gas (Cl₂)","Sodium metal (Na)","Hydrogen gas (H₂)","Oxygen gas (O₂)"],1,"Na⁺ cations migrate to the negative cathode and are reduced: Na⁺ + e⁻ → Na(l).","G12 Chem (New) U2"],
    ["Electrochemistry","Medium",2023,"New Curriculum","What is the main purpose of the salt bridge in a galvanic cell?",["Supply electrons to the wire","Maintain electrical neutrality by allowing ion migration","Increase cell voltage indefinitely","Prevent oxidation"],1,"Ions flow from the salt bridge into both half-cells to prevent charge buildup.","G12 Chem (New) U2"],
    ["Industrial Chemistry","Easy",2023,"New Curriculum","Which industrial process synthesizes ammonia (NH₃) from N₂ and H₂ using an iron catalyst?",["Contact process","Haber-Bosch process","Ostwald process","Solvay process"],1,"The Haber process produces ammonia at high pressure and ~450 °C over Fe catalyst.","G12 Chem (New) U3"],
    ["Industrial Chemistry","Easy",2023,"New Curriculum","Sulfuric acid (H₂SO₄) is manufactured industrially using a V₂O₅ catalyst in the:",["Contact process","Haber process","Hall-Héroult process","Frasch process"],0,"The Contact process oxidizes SO₂ to SO₃ over vanadium(V) oxide before forming H₂SO₄.","G12 Chem (New) U3"],
    ["Industrial Chemistry","Medium",2023,"New Curriculum","Which raw materials are primarily heated in a rotary kiln to manufacture Portland cement in Ethiopia?",["Limestone (CaCO₃) and clay","Sodium chloride and sulfur","Bauxite and cryolite","Crude oil and nitrogen"],0,"Limestone and clay/shale are calcined to form calcium silicates (clinker), then ground with gypsum.","G12 Chem (New) U3"],
    ["Industrial Chemistry","Medium",2023,"New Curriculum","Nitric acid (HNO₃) is produced industrially by catalytic oxidation of ammonia in the:",["Ostwald process","Solvay process","Bessemer process","Bosch process"],0,"The Ostwald process oxidizes NH₃ over a Pt-Rh catalyst to NO, NO₂, and then HNO₃.","G12 Chem (New) U3"],
    ["Industrial Chemistry","Easy",2023,"New Curriculum","Sodium carbonate (Na₂CO₃, soda ash) is manufactured industrially via the:",["Solvay process","Contact process","Haber process","Haber-Ostwald process"],0,"The Solvay process reacts brine (NaCl), limestone, and ammonia to produce Na₂CO₃.","G12 Chem (New) U3"],
    ["Polymers","Easy",2023,"New Curriculum","What is the monomer unit used to synthesize polyethylene (polyethene)?",["Ethane (C₂H₆)","Ethene (CH₂=CH₂)","Ethyne (C₂H₂)","Ethanol"],1,"Addition polymerization opens the C=C double bond of ethene monomers to form long chains.","G12 Chem (New) U4"],
    ["Polymers","Medium",2023,"New Curriculum","Which type of polymerization joins monomers while eliminating a small molecule such as H₂O or HCl?",["Addition polymerization","Condensation polymerization","Free-radical cracking","Vulcanization"],1,"Nylon, polyesters, and proteins form via condensation polymerization releasing small molecules.","G12 Chem (New) U4"],
    ["Polymers","Medium",2023,"New Curriculum","Heating natural rubber with sulfur to form cross-links that increase strength and elasticity is called:",["Saponification","Vulcanization","Galvanization","Annealing"],1,"Vulcanization introduces disulfide bridges between polyisoprene polymer chains.","G12 Chem (New) U4"],
    ["Polymers","Easy",2023,"New Curriculum","Starch and cellulose are both natural condensation polymers made from which monomer?",["Amino acids","Glucose","Nucleotides","Fatty acids"],1,"Both starch and cellulose are polysaccharides built from glucose units (α vs β linkages).","G12 Chem (New) U4"],
    ["Polymers","Medium",2023,"New Curriculum","Polymers that soften repeatedly when heated and harden on cooling (e.g., PVC, polyethylene) are:",["Thermoplastics","Thermosetting plastics","Elastomers only","Ceramics"],0,"Thermoplastics lack permanent covalent cross-links, allowing remolding on heating.","G12 Chem (New) U4"],
    ["Environmental Chemistry","Easy",2023,"New Curriculum","Which atmospheric pollutants primarily cause acid rain when dissolved in cloud water?",["SO₂ and NOₓ","N₂ and Ar","CH₄ and He","O₂ and H₂"],0,"Sulfur dioxide and nitrogen oxides form sulfurous/sulfuric and nitric acids in rain.","G12 Chem (New) U5"],
    ["Environmental Chemistry","Medium",2023,"New Curriculum","Chlorofluorocarbons (CFCs) damage the stratospheric ozone layer because UV light releases reactive:",["Chlorine free radicals (Cl•)","Sodium ions","Carbonates","Helium atoms"],0,"A single Cl• radical catalytically destroys thousands of O₃ molecules.","G12 Chem (New) U5"],
    ["Environmental Chemistry","Medium",2023,"New Curriculum","Excessive fertilizer runoff (nitrates and phosphates) into lakes causing algal blooms and oxygen depletion is:",["Eutrophication","Sublimation","Desalination","Calcination"],0,"Nutrient enrichment triggers rapid algal growth whose decay consumes dissolved O₂.","G12 Chem (New) U5"]
  ])
];

/* ==================== APPLICATION STATE ==================== */
let questionBank = [];
let historyData = [];
let mistakeBank = {};
let prefs = { theme: "light", font: "md", sound: true };

let exam = null;
let timerInterval = null;
let qTickInterval = null;
let lastResultData = null;

/* ==================== UTILITY HELPERS ==================== */
const $ = (id) => document.getElementById(id);

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(msg) {
  const el = $("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add("hidden"), 2800);
}

function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function playBeep(freq = 880, duration = 0.14) {
  if (!prefs.sound) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    /* Ignore blocked audio */
  }
}

/* ==================== AUTO-UPGRADE EXISTING HTML ==================== */
function upgradeExistingDOM() {
  // 1. Upgrade Timer presets for 50-question entrance exams
  const timerPreset = $("timerPreset");
  if (timerPreset && !timerPreset.querySelector('option[value="90"]')) {
    timerPreset.innerHTML = `
      <option value="15">15 Minutes</option>
      <option value="30">30 Minutes</option>
      <option value="45">45 Minutes</option>
      <option value="60" selected>60 Minutes (50 Qs)</option>
      <option value="90">90 Minutes</option>
      <option value="120">120 Minutes (Official 2-Hr)</option>
      <option value="0">Untimed</option>
      <option value="custom">Custom Minutes...</option>
    `;
  }

  // 2. Upgrade Question Count dropdown to include 20, 30, and 50
  const qCount = $("questionCount");
  if (qCount && !qCount.querySelector('option[value="50"]')) {
    qCount.innerHTML = `
      <option value="10">10 Questions</option>
      <option value="20">20 Questions</option>
      <option value="30">30 Questions</option>
      <option value="50" selected>50 Questions (Full Subject)</option>
      <option value="all">All Matching</option>
    `;
  }

  // 3. Upgrade Year filter to include 2023 New Curriculum
  const yrFilter = $("yearFilter");
  if (yrFilter && !yrFilter.querySelector('option[value="2023"]')) {
    yrFilter.innerHTML = `
      <option value="all" selected>All Years (2015–2023)</option>
      <option value="2015">2015 (Old Exam)</option>
      <option value="2016">2016 (Old Exam)</option>
      <option value="2017">2017 (Old Exam)</option>
      <option value="2018">2018 (Old Exam)</option>
      <option value="2023">2023 (New Curriculum)</option>
    `;
  }

  // 4. Inject Question Source filter right after Year filter
  if (yrFilter && !$("sourceFilter")) {
    const field = document.createElement("div");
    field.className = "field";
    field.innerHTML = `
      <label for="sourceFilter">Question Source</label>
      <select id="sourceFilter">
        <option value="all" selected>All (20 Old Exam + 30 New)</option>
        <option value="Old Exam">Old Entrance Exam (20/subj)</option>
        <option value="New Curriculum">New Curriculum (30/subj)</option>
      </select>
    `;
    yrFilter.closest(".field")?.insertAdjacentElement("afterend", field);
  }

  // 5. Inject Source Badge inside Exam Question Header
  const yrBadge = $("qYearBadge");
  if (yrBadge && !$("qSourceBadge")) {
    const badge = document.createElement("span");
    badge.id = "qSourceBadge";
    badge.className = "badge badge-new";
    badge.textContent = "New Curriculum";
    yrBadge.insertAdjacentElement("afterend", badge);
  }

  // 6. Update Reset button label & shortcut hints
  if ($("resetBankBtn")) $("resetBankBtn").textContent = "Reset to Default 200";
  if ($("newYear")) $("newYear").value = "2023";
  if ($("openCalcBtn")) $("openCalcBtn").title = "Shortcut: K";
  const hint = document.querySelector(".hint-text");
  if (hint) {
    hint.textContent = "Tip: Right-click any option (or tap ✕) to eliminate it. Shortcuts: 1–4 / A–D, ←/→, F (Flag), K (Calc), N (Notes).";
  }
}

/* ==================== PERSISTENCE ==================== */
function loadStorage() {
  try {
    const savedBank = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_QS));
    questionBank = Array.isArray(savedBank) && savedBank.length ? savedBank : [...DEFAULT_QUESTIONS];
  } catch {
    questionBank = [...DEFAULT_QUESTIONS];
  }

  try {
    historyData = JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY)) || [];
  } catch {
    historyData = [];
  }

  try {
    mistakeBank = JSON.parse(localStorage.getItem(STORAGE_KEYS.MISTAKES)) || {};
  } catch {
    mistakeBank = {};
  }

  try {
    const p = JSON.parse(localStorage.getItem(STORAGE_KEYS.PREFS));
    if (p) prefs = { ...prefs, ...p };
  } catch {
    /* Defaults */
  }
}

function savePrefs() {
  localStorage.setItem(STORAGE_KEYS.PREFS, JSON.stringify(prefs));
}

function saveActiveSession() {
  if (!exam) return;
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(exam));
}

function clearActiveSession() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
}

/* ==================== THEME & FONT ==================== */
function applyPrefs() {
  document.documentElement.setAttribute("data-theme", prefs.theme);
  $("themeToggleBtn").textContent = prefs.theme === "dark" ? "☀️" : "🌙";
  document.body.className = `font-${prefs.font}`;
  document.querySelectorAll("[data-font]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.font === prefs.font);
  });
  $("soundToggleBtn").textContent = prefs.sound ? "🔔" : "🔕";
}

/* ==================== VIEW SWITCHING ==================== */
function showView(viewId) {
  ["dashboardView", "examView", "resultsView"].forEach((id) => {
    $(id).classList.toggle("hidden", id !== viewId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==================== DASHBOARD RENDERING ==================== */
function renderDashboard() {
  $("totalBankBadge").textContent = `${questionBank.length} Questions Loaded`;
  $("mistakeCountBadge").textContent = Object.keys(mistakeBank).length;

  const savedSession = localStorage.getItem(STORAGE_KEYS.SESSION);
  if (savedSession) {
    try {
      const s = JSON.parse(savedSession);
      const answered = Object.keys(s.answers || {}).length;
      $("resumeInfoText").textContent = `${s.title} • ${answered}/${s.questions.length} answered • Mode: ${s.mode}`;
      $("resumeBanner").classList.remove("hidden");
    } catch {
      $("resumeBanner").classList.add("hidden");
    }
  } else {
    $("resumeBanner").classList.add("hidden");
  }

  const grid = $("subjectGrid");
  grid.innerHTML = "";
  Object.keys(SUBJECT_META).forEach((subj) => {
    const meta = SUBJECT_META[subj];
    const qs = questionBank.filter((q) => q.subject === subj);
    const oldCount = qs.filter((q) => q.source === "Old Exam").length;
    const newCount = qs.filter((q) => q.source === "New Curriculum").length;
    const topics = new Set(qs.map((q) => q.topic)).size;
    const subjHistory = historyData.filter((h) => h.subject === subj);
    const best = subjHistory.length ? Math.max(...subjHistory.map((h) => h.percent)) + "%" : "—";
    const avg = subjHistory.length
      ? Math.round(subjHistory.reduce((acc, h) => acc + h.percent, 0) / subjHistory.length) + "%"
      : "—";

    const card = document.createElement("div");
    card.className = "subject-card";
    card.style.setProperty("--accent", meta.accent);
    card.innerHTML = `
      <div>
        <div class="subject-top">
          <div>
            <h3>${subj}</h3>
            <p class="muted" style="font-size:0.86em;">${meta.desc}</p>
          </div>
          <span class="subject-icon">${meta.icon}</span>
        </div>
        <div class="subject-split">
          <span class="badge badge-old">${oldCount} Old Exam</span>
          <span class="badge badge-new">${newCount} New Curriculum</span>
        </div>
        <div class="subject-stats">
          <div><span class="muted">Total Qs:</span> <strong>${qs.length}</strong></div>
          <div><span class="muted">Topics:</span> <strong>${topics}</strong></div>
          <div><span class="muted">Best:</span> <strong>${best}</strong></div>
          <div><span class="muted">Avg:</span> <strong>${avg}</strong></div>
        </div>
      </div>
      <button class="btn btn-primary" data-start-subject="${subj}">Start ${subj} (${qs.length} Qs)</button>
    `;
    grid.appendChild(card);
  });

  const histEl = $("historyList");
  if (!historyData.length) {
    histEl.innerHTML = `<p class="muted">No completed exams yet. Pick a subject above to start practicing.</p>`;
  } else {
    histEl.innerHTML = historyData.slice(0, 12).map((h) => `
      <div class="history-item">
        <div>
          <strong>${escapeHtml(h.title)}</strong>
          <span class="badge badge-muted">${escapeHtml(h.mode)}</span>
          <span class="muted" style="font-size:0.85em;margin-left:0.35rem;">${escapeHtml(h.date)}</span>
        </div>
        <div>
          <strong>${h.correct}/${h.total} (${h.percent}%)</strong>
          <span class="muted" style="margin-left:0.5rem;">${formatClock(h.timeUsed)}</span>
        </div>
      </div>
    `).join("");
  }
}

/* ==================== START EXAM ENGINE ==================== */
function getSelectedDurationSeconds() {
  const preset = $("timerPreset").value;
  if (preset === "0") return 0;
  if (preset === "custom") {
    const mins = Math.max(1, Math.min(300, Number($("customMinutes").value) || 45));
    return mins * 60;
  }
  return Number(preset) * 60;
}

function buildPreparedQuestions(rawList, ignoreCount = false) {
  const doShuffleQ = $("shuffleQuestions").checked;
  const doShuffleOpt = $("shuffleChoices").checked;
  let list = doShuffleQ ? shuffleArray(rawList) : [...rawList];

  const countVal = $("questionCount").value;
  if (!ignoreCount && countVal !== "all") {
    list = list.slice(0, Number(countVal));
  }

  return list.map((q) => {
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
    const finalOpts = doShuffleOpt ? shuffleArray(indexed) : indexed;
    return {
      ...q,
      options: finalOpts.map((o) => o.text),
      answer: finalOpts.findIndex((o) => o.isCorrect)
    };
  });
}

function startExam({ subject, customPool = null, title = null, ignoreCount = false }) {
  const diff = $("difficultyFilter").value;
  const yr = $("yearFilter").value;
  const src = $("sourceFilter") ? $("sourceFilter").value : "all";

  const pool = customPool ? [...customPool] : questionBank.filter((q) => {
    if (subject !== "ALL" && q.subject !== subject) return false;
    if (diff !== "all" && q.difficulty !== diff) return false;
    if (yr !== "all" && String(q.year) !== yr) return false;
    if (src !== "all" && q.source !== src) return false;
    return true;
  });

  if (!pool.length) {
    showToast("No questions match your selected filters. Try broadening Source, Difficulty, or Year.");
    return;
  }

  const prepared = buildPreparedQuestions(pool, ignoreCount);
  const mode = $("studyMode").value;
  const totalSeconds = mode === "flash" ? 0 : getSelectedDurationSeconds();

  exam = {
    title: title || (subject === "ALL" ? "Full Mock Exam" : subject),
    subject: subject === "ALL" ? "Full Mock" : subject,
    studentName: $("studentName").value.trim() || "Student",
    mode,
    questions: prepared,
    currentIndex: 0,
    answers: {},
    flagged: {},
    eliminated: {},
    revealedFlash: {},
    timePerQ: {},
    totalSeconds,
    remainingSeconds: totalSeconds,
    elapsedSeconds: 0,
    tabSwitches: 0,
    paused: false,
    scratchpad: "",
    navFilter: "all",
    warned5: false,
    warned2: false
  };

  launchExamUI();
}

function launchExamUI() {
  showView("examView");
  $("examSubjectPill").textContent = exam.title;
  const modeLabels = { strict: "Strict Exam", practice: "Guided Practice", flash: "Flash Review" };
  $("examModePill").textContent = modeLabels[exam.mode];
  $("scratchpadArea").value = exam.scratchpad || "";

  $("openFormulaBtn").disabled = exam.mode === "strict";
  $("openFormulaBtn").title = exam.mode === "strict" ? "Locked in Strict Exam Mode" : "Open Quick Reference Sheet";

  $("focusWarnPill").classList.toggle("hidden", exam.mode !== "strict" || exam.tabSwitches === 0);
  $("focusWarnPill").textContent = `Tab Switches: ${exam.tabSwitches}`;

  $("pauseOverlay").classList.toggle("hidden", !exam.paused);

  renderQuestion();
  renderNavigator();
  startTimers();
  saveActiveSession();
}

/* ==================== TIMERS & FOCUS MONITOR ==================== */
function startTimers() {
  stopTimers();
  updateTimerDisplay();

  timerInterval = setInterval(() => {
    if (!exam || exam.paused) return;
    exam.elapsedSeconds += 1;

    if (exam.totalSeconds > 0) {
      exam.remainingSeconds -= 1;
      updateTimerDisplay();

      if (exam.remainingSeconds === 300 && !exam.warned5) {
        exam.warned5 = true;
        playBeep(660, 0.2);
        showToast("5 minutes remaining!");
      }
      if (exam.remainingSeconds === 120 && !exam.warned2) {
        exam.warned2 = true;
        playBeep(920, 0.25);
        showToast("2 minutes remaining! Wrap up your answers.");
      }
      if (exam.remainingSeconds <= 0) {
        playBeep(440, 0.4);
        showToast("Time is up! Submitting exam automatically.");
        finishExam();
        return;
      }
    }

    if (exam.elapsedSeconds % 5 === 0) saveActiveSession();
  }, 1000);

  qTickInterval = setInterval(() => {
    if (!exam || exam.paused) return;
    const idx = exam.currentIndex;
    exam.timePerQ[idx] = (exam.timePerQ[idx] || 0) + 1;
    $("qTimeSpent").textContent = formatClock(exam.timePerQ[idx]);
  }, 1000);
}

function stopTimers() {
  clearInterval(timerInterval);
  clearInterval(qTickInterval);
}

function updateTimerDisplay() {
  const box = $("timerBox");
  box.classList.remove("warn", "danger");

  if (exam.totalSeconds === 0) {
    $("timerDisplay").textContent = "Untimed";
    return;
  }

  $("timerDisplay").textContent = formatClock(exam.remainingSeconds);
  if (exam.remainingSeconds <= 120) box.classList.add("danger");
  else if (exam.remainingSeconds <= 300) box.classList.add("warn");
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden && exam && !exam.paused && exam.mode === "strict") {
    exam.tabSwitches += 1;
    $("focusWarnPill").classList.remove("hidden");
    $("focusWarnPill").textContent = `Tab Switches: ${exam.tabSwitches}`;
    saveActiveSession();
  }
});

/* ==================== RENDER QUESTION & OPTIONS ==================== */
function renderQuestion() {
  const idx = exam.currentIndex;
  const q = exam.questions[idx];
  const letters = ["A", "B", "C", "D"];

  $("qCounter").textContent = `Question ${idx + 1} of ${exam.questions.length}`;
  $("qTopicBadge").textContent = q.topic;
  $("qDiffBadge").textContent = q.difficulty;
  $("qYearBadge").textContent = q.year;

  const srcBadge = $("qSourceBadge");
  if (srcBadge) {
    srcBadge.textContent = q.source || "Custom";
    srcBadge.className = `badge ${q.source === "Old Exam" ? "badge-old" : "badge-new"}`;
  }

  $("qTimeSpent").textContent = formatClock(exam.timePerQ[idx] || 0);
  $("questionText").textContent = q.question;

  const isFlagged = Boolean(exam.flagged[idx]);
  $("flagBtn").textContent = isFlagged ? "★ Flagged" : "☆ Flag";
  $("flagBtn").classList.toggle("btn-warning", isFlagged);
  $("flagBtn").classList.toggle("btn-outline", !isFlagged);

  const answeredCount = Object.keys(exam.answers).length;
  $("examProgressFill").style.width = `${(answeredCount / exam.questions.length) * 100}%`;

  const listEl = $("optionsList");
  listEl.innerHTML = "";

  const chosen = exam.answers[idx];
  const elimSet = new Set(exam.eliminated[idx] || []);
  const showSolution =
    (exam.mode === "practice" && chosen !== undefined) ||
    (exam.mode === "flash" && exam.revealedFlash[idx]);

  q.options.forEach((optText, optIdx) => {
    const row = document.createElement("div");
    row.className = "option-item";
    if (chosen === optIdx) row.classList.add("selected");
    if (elimSet.has(optIdx)) row.classList.add("eliminated");

    if (showSolution) {
      if (optIdx === q.answer) row.classList.add("correct");
      else if (chosen === optIdx && optIdx !== q.answer) row.classList.add("wrong");
    }

    row.innerHTML = `
      <span class="option-letter">${letters[optIdx]}</span>
      <span class="option-text">${escapeHtml(optText)}</span>
      <button type="button" class="elim-btn" title="Eliminate option">✕</button>
    `;

    row.addEventListener("click", (e) => {
      if (e.target.closest(".elim-btn")) return;
      selectOption(optIdx);
    });

    row.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      toggleEliminate(optIdx);
    });

    row.querySelector(".elim-btn").addEventListener("click", () => toggleEliminate(optIdx));
    listEl.appendChild(row);
  });

  $("flashControls").classList.toggle("hidden", exam.mode !== "flash" || showSolution);

  const fb = $("instantFeedback");
  if (showSolution) {
    fb.classList.remove("hidden", "correct", "wrong");
    if (chosen === q.answer) {
      fb.classList.add("correct");
      $("feedbackTitle").textContent = "✓ Correct Answer!";
    } else if (chosen !== undefined) {
      fb.classList.add("wrong");
      $("feedbackTitle").textContent = `✕ Incorrect — Correct Answer: ${letters[q.answer]}`;
    } else {
      $("feedbackTitle").textContent = `Answer: ${letters[q.answer]}`;
    }
    $("feedbackBody").textContent = q.explanation;
    $("feedbackRef").textContent = q.ref ? `Reference: ${q.ref}` : "";
  } else {
    fb.classList.add("hidden");
  }

  $("prevQBtn").disabled = idx === 0;
  $("nextQBtn").textContent = idx === exam.questions.length - 1 ? "Finish & Submit" : "Next →";
}

function selectOption(optIdx) {
  const idx = exam.currentIndex;
  if (exam.mode === "practice" && exam.answers[idx] !== undefined) return;
  exam.answers[idx] = optIdx;
  saveActiveSession();
  renderQuestion();
  renderNavigator();
}

function toggleEliminate(optIdx) {
  const idx = exam.currentIndex;
  const arr = exam.eliminated[idx] || [];
  const pos = arr.indexOf(optIdx);
  if (pos >= 0) arr.splice(pos, 1);
  else arr.push(optIdx);
  exam.eliminated[idx] = arr;
  saveActiveSession();
  renderQuestion();
}

function renderNavigator() {
  const grid = $("navGrid");
  grid.innerHTML = "";

  exam.questions.forEach((_, i) => {
    const isAnswered = exam.answers[i] !== undefined;
    const isFlagged = Boolean(exam.flagged[i]);

    if (exam.navFilter === "unanswered" && isAnswered) return;
    if (exam.navFilter === "flagged" && !isFlagged) return;

    const btn = document.createElement("button");
    btn.className = "nav-btn";
    if (i === exam.currentIndex) btn.classList.add("current");
    else if (isAnswered) btn.classList.add("answered");
    if (isFlagged) btn.classList.add("flagged");
    btn.textContent = i + 1;

    btn.addEventListener("click", () => {
      exam.currentIndex = i;
      renderQuestion();
      renderNavigator();
      $("navSidebar").classList.remove("open");
    });
    grid.appendChild(btn);
  });
}

/* ==================== SUBMIT & RESULTS ANALYTICS ==================== */
function finishExam() {
  stopTimers();
  clearActiveSession();

  const total = exam.questions.length;
  let correct = 0;
  const topicStats = {};
  let fastCorrect = 0, fastTotal = 0, slowCorrect = 0, slowTotal = 0;
  const avgQTime = Math.max(1, exam.elapsedSeconds / total);

  exam.questions.forEach((q, i) => {
    const chosen = exam.answers[i];
    const isRight = chosen === q.answer;
    if (isRight) correct += 1;

    if (!topicStats[q.topic]) topicStats[q.topic] = { right: 0, total: 0 };
    topicStats[q.topic].total += 1;
    if (isRight) topicStats[q.topic].right += 1;

    const spent = exam.timePerQ[i] || 0;
    if (spent <= avgQTime) {
      fastTotal += 1;
      if (isRight) fastCorrect += 1;
    } else {
      slowTotal += 1;
      if (isRight) slowCorrect += 1;
    }

    if (!isRight) {
      mistakeBank[q.id] = { streak: 0 };
    } else if (mistakeBank[q.id]) {
      mistakeBank[q.id].streak += 1;
      if (mistakeBank[q.id].streak >= 2) delete mistakeBank[q.id];
    }
  });

  localStorage.setItem(STORAGE_KEYS.MISTAKES, JSON.stringify(mistakeBank));

  const percent = Math.round((correct / total) * 100);
  const grade = percent >= 90 ? "A+" : percent >= 80 ? "A" : percent >= 70 ? "B" : percent >= 60 ? "C" : percent >= 50 ? "D" : "F";

  const record = {
    title: exam.title,
    subject: exam.subject,
    studentName: exam.studentName,
    mode: exam.mode,
    correct,
    total,
    percent,
    grade,
    timeUsed: exam.elapsedSeconds,
    tabSwitches: exam.tabSwitches,
    date: new Date().toLocaleDateString()
  };

  historyData.unshift(record);
  if (historyData.length > 40) historyData.pop();
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(historyData));

  lastResultData = {
    ...record,
    questions: exam.questions,
    answers: exam.answers,
    flagged: exam.flagged,
    timePerQ: exam.timePerQ,
    topicStats,
    fastAcc: fastTotal ? Math.round((fastCorrect / fastTotal) * 100) : 0,
    slowAcc: slowTotal ? Math.round((slowCorrect / slowTotal) * 100) : 0
  };

  exam = null;
  renderResults("all");
  showView("resultsView");
}

function renderResults(reviewFilter = "all") {
  const r = lastResultData;
  if (!r) return;

  $("resultPercent").textContent = `${r.percent}%`;
  $("resultGrade").textContent = `Grade ${r.grade}`;
  $("resultHeadline").textContent = `${r.studentName} — ${r.title}`;
  $("resultMeta").textContent = `Mode: ${r.mode.toUpperCase()} • Completed on ${r.date}`;
  $("statScore").textContent = `${r.correct} / ${r.total}`;
  $("statTime").textContent = formatClock(r.timeUsed);
  $("statAvgTime").textContent = `${Math.round(r.timeUsed / r.total)}s`;
  $("statFocus").textContent = r.mode === "strict"
    ? (r.tabSwitches === 0 ? "Clean (0 switches)" : `${r.tabSwitches} Tab Switch(es)`)
    : "N/A";

  const circ = 326.7;
  const circle = $("scoreRingCircle");
  circle.style.strokeDashoffset = circ;
  requestAnimationFrame(() => {
    circle.style.strokeDashoffset = circ - (circ * r.percent) / 100;
    circle.style.stroke = r.percent >= 70 ? "var(--success)" : r.percent >= 50 ? "var(--warning)" : "var(--danger)";
  });

  const tb = $("topicBreakdown");
  tb.innerHTML = Object.entries(r.topicStats).map(([topic, st]) => {
    const pct = Math.round((st.right / st.total) * 100);
    return `
      <div class="topic-row">
        <div class="topic-row-head">
          <strong>${escapeHtml(topic)}</strong>
          <span>${st.right}/${st.total} (${pct}%)</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      </div>
    `;
  }).join("");

  const insight = $("speedInsight");
  let tip = "Balanced pacing across questions.";
  if (r.fastAcc < r.slowAcc - 15) tip = "You scored higher when taking extra time — slow down slightly on tricky questions.";
  else if (r.fastAcc > r.slowAcc + 15) tip = "Your first instincts are strong! Avoid overthinking difficult questions.";

  insight.innerHTML = `
    <p><strong>Faster-than-average questions:</strong> ${r.fastAcc}% accuracy</p>
    <p><strong>Slower-than-average questions:</strong> ${r.slowAcc}% accuracy</p>
    <p><strong>Coaching Tip:</strong> ${tip}</p>
  `;

  const letters = ["A", "B", "C", "D"];
  const revEl = $("reviewList");
  const filtered = r.questions.map((q, i) => ({ q, i })).filter(({ q, i }) => {
    const isRight = r.answers[i] === q.answer;
    if (reviewFilter === "correct") return isRight;
    if (reviewFilter === "incorrect") return !isRight;
    if (reviewFilter === "flagged") return Boolean(r.flagged[i]);
    return true;
  });

  if (!filtered.length) {
    revEl.innerHTML = `<p class="muted">No questions match this filter.</p>`;
  } else {
    revEl.innerHTML = filtered.map(({ q, i }) => {
      const chosen = r.answers[i];
      const isRight = chosen === q.answer;
      return `
        <div class="review-item ${isRight ? "correct" : "wrong"}">
          <div class="section-head" style="margin-bottom:0.45rem;">
            <strong>Q${i + 1}. ${escapeHtml(q.question)}</strong>
            <span class="badge ${q.source === "Old Exam" ? "badge-old" : "badge-new"}">
              ${escapeHtml(q.topic)} • ${escapeHtml(q.source || "Custom")} • ${r.timePerQ[i] || 0}s
            </span>
          </div>
          <p>
            <strong>Your Answer:</strong> ${chosen !== undefined ? `${letters[chosen]}. ${escapeHtml(q.options[chosen])}` : "<em>Unanswered</em>"}<br/>
            <strong>Correct Answer:</strong> ${letters[q.answer]}. ${escapeHtml(q.options[q.answer])}
          </p>
          <p class="muted" style="margin-bottom:0.25rem;"><strong>Explanation:</strong> ${escapeHtml(q.explanation)}</p>
          ${q.ref ? `<small class="ref-tag">Ref: ${escapeHtml(q.ref)}</small>` : ""}
        </div>
      `;
    }).join("");
  }

  $("retakeWrongBtn").disabled = r.correct === r.total;
}

/* ==================== SCIENTIFIC CALCULATOR ==================== */
let calcExpr = "";

function handleCalcClick(btn) {
  const action = btn.dataset.action;
  const val = btn.dataset.val;
  const disp = $("calcDisplay");

  if (action === "clear") {
    calcExpr = "";
    disp.value = "0";
    return;
  }
  if (action === "back") {
    calcExpr = calcExpr.slice(0, -1);
    disp.value = calcExpr || "0";
    return;
  }
  if (action === "eval") {
    try {
      const sanitized = calcExpr
        .replace(/pi/g, "Math.PI")
        .replace(/sqrt\(/g, "Math.sqrt(")
        .replace(/sin\(/g, "Math.sin((Math.PI/180)*")
        .replace(/cos\(/g, "Math.cos((Math.PI/180)*")
        .replace(/tan\(/g, "Math.tan((Math.PI/180)*")
        .replace(/log\(/g, "Math.log10(")
        .replace(/ln\(/g, "Math.log(")
        .replace(/\^/g, "**");

      if (/[^0-9+\-*/().,\sA-Za-z]/.test(sanitized)) throw new Error("Invalid");
      const result = Function(`"use strict"; return (${sanitized});`)();
      if (!Number.isFinite(result)) throw new Error("NaN");
      calcExpr = String(Number(result.toFixed(6)));
      disp.value = calcExpr;
    } catch {
      disp.value = "Error";
      calcExpr = "";
    }
    return;
  }

  calcExpr += val;
  disp.value = calcExpr;
}

/* ==================== EVENT BINDINGS ==================== */
function initEvents() {
  $("themeToggleBtn").addEventListener("click", () => {
    prefs.theme = prefs.theme === "dark" ? "light" : "dark";
    savePrefs();
    applyPrefs();
  });

  document.querySelectorAll("[data-font]").forEach((btn) => {
    btn.addEventListener("click", () => {
      prefs.font = btn.dataset.font;
      savePrefs();
      applyPrefs();
    });
  });

  $("soundToggleBtn").addEventListener("click", () => {
    prefs.sound = !prefs.sound;
    savePrefs();
    applyPrefs();
  });

  $("brandHomeBtn").addEventListener("click", () => {
    if (exam && !confirm("Leave the active exam? Your progress is auto-saved so you can resume later.")) return;
    if (exam) {
      saveActiveSession();
      stopTimers();
      exam = null;
    }
    renderDashboard();
    showView("dashboardView");
  });

  $("timerPreset").addEventListener("change", (e) => {
    $("customTimerWrap").classList.toggle("hidden", e.target.value !== "custom");
  });

  $("subjectGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-start-subject]");
    if (!btn) return;
    startExam({ subject: btn.dataset.startSubject });
  });

  $("startMockBtn").addEventListener("click", () => {
    startExam({ subject: "ALL", title: "Full Mock Exam (All 4 Subjects)" });
  });

  $("startMistakeBankBtn").addEventListener("click", () => {
    const ids = Object.keys(mistakeBank);
    const pool = questionBank.filter((q) => ids.includes(q.id));
    if (!pool.length) {
      showToast("Your Mistake Bank is empty! Great job.");
      return;
    }
    startExam({ subject: "ALL", customPool: pool, title: "Mistake Bank Drill", ignoreCount: true });
  });

  $("resumeExamBtn").addEventListener("click", () => {
    try {
      exam = JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION));
      if (exam) launchExamUI();
    } catch {
      clearActiveSession();
      renderDashboard();
    }
  });

  $("discardSessionBtn").addEventListener("click", () => {
    clearActiveSession();
    renderDashboard();
    showToast("Saved exam discarded.");
  });

  $("clearHistoryBtn").addEventListener("click", () => {
    if (!historyData.length || !confirm("Clear all attempt history?")) return;
    historyData = [];
    localStorage.setItem(STORAGE_KEYS.HISTORY, "[]");
    renderDashboard();
  });

  $("prevQBtn").addEventListener("click", () => {
    if (exam.currentIndex > 0) {
      exam.currentIndex -= 1;
      renderQuestion();
      renderNavigator();
    }
  });

  $("nextQBtn").addEventListener("click", () => {
    if (exam.currentIndex < exam.questions.length - 1) {
      exam.currentIndex += 1;
      renderQuestion();
      renderNavigator();
    } else {
      $("submitExamBtn").click();
    }
  });

  $("flagBtn").addEventListener("click", () => {
    const idx = exam.currentIndex;
    exam.flagged[idx] = !exam.flagged[idx];
    saveActiveSession();
    renderQuestion();
    renderNavigator();
  });

  $("revealFlashBtn").addEventListener("click", () => {
    exam.revealedFlash[exam.currentIndex] = true;
    renderQuestion();
  });

  $("pauseExamBtn").addEventListener("click", () => {
    exam.paused = true;
    $("pauseOverlay").classList.remove("hidden");
    saveActiveSession();
  });

  $("resumeFromPauseBtn").addEventListener("click", () => {
    exam.paused = false;
    $("pauseOverlay").classList.add("hidden");
  });

  $("submitExamBtn").addEventListener("click", () => {
    const unanswered = exam.questions.length - Object.keys(exam.answers).length;
    const msg = unanswered > 0
      ? `You have ${unanswered} unanswered question(s). Submit exam now?`
      : "Submit your exam and view results?";
    if (confirm(msg)) finishExam();
  });

  document.querySelectorAll("[data-nav-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-nav-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      exam.navFilter = btn.dataset.navFilter;
      renderNavigator();
    });
  });

  $("toggleNavDrawerBtn").addEventListener("click", () => $("navSidebar").classList.add("open"));
  $("closeNavDrawerBtn").addEventListener("click", () => $("navSidebar").classList.remove("open"));

  $("openCalcBtn").addEventListener("click", () => $("calcModal").classList.remove("hidden"));
  $("openScratchBtn").addEventListener("click", () => $("scratchModal").classList.remove("hidden"));
  $("openFormulaBtn").addEventListener("click", () => $("formulaModal").classList.remove("hidden"));
  $("openBankManagerBtn").addEventListener("click", () => $("bankModal").classList.remove("hidden"));

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => $(btn.dataset.closeModal).classList.add("hidden"));
  });

  $("calcButtons").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn) handleCalcClick(btn);
  });

  $("scratchpadArea").addEventListener("input", (e) => {
    if (exam) {
      exam.scratchpad = e.target.value;
      saveActiveSession();
    }
  });

  $("clearScratchBtn").addEventListener("click", () => {
    $("scratchpadArea").value = "";
    if (exam) {
      exam.scratchpad = "";
      saveActiveSession();
    }
  });

  $("reviewFilters").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-review]");
    if (!chip) return;
    $("reviewFilters").querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    renderResults(chip.dataset.review);
  });

  $("copySummaryBtn").addEventListener("click", () => {
    const r = lastResultData;
    const text = [
      `📘 ExamPrep Pro Result`,
      `👤 Student: ${r.studentName}`,
      `📚 Exam: ${r.title} (${r.mode})`,
      `✅ Score: ${r.correct}/${r.total} (${r.percent}% — Grade ${r.grade})`,
      `⏱ Time Used: ${formatClock(r.timeUsed)}`,
      `📅 Date: ${r.date}`
    ].join("\n");
    navigator.clipboard.writeText(text)
      .then(() => showToast("Summary copied! Ready to paste into Telegram."))
      .catch(() => showToast("Copy failed — please copy manually."));
  });

  $("printReportBtn").addEventListener("click", () => window.print());

  $("retakeWrongBtn").addEventListener("click", () => {
    const wrongQs = lastResultData.questions.filter((q, i) => lastResultData.answers[i] !== q.answer);
    if (wrongQs.length) {
      startExam({
        subject: lastResultData.subject,
        customPool: wrongQs,
        title: `${lastResultData.title} (Retry Missed)`,
        ignoreCount: true
      });
    }
  });

  $("backToDashBtn").addEventListener("click", () => {
    renderDashboard();
    showView("dashboardView");
  });

  $("addQuestionForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const newQ = {
      id: "custom-" + Date.now(),
      subject: $("newSubject").value,
      topic: $("newTopic").value.trim(),
      difficulty: $("newDifficulty").value,
      year: Number($("newYear").value) || 2023,
      source: "Custom",
      question: $("newQuestionText").value.trim(),
      options: [$("opt0").value.trim(), $("opt1").value.trim(), $("opt2").value.trim(), $("opt3").value.trim()],
      answer: Number($("newCorrect").value),
      explanation: $("newExplanation").value.trim(),
      ref: $("newRef").value.trim()
    };
    questionBank.push(newQ);
    localStorage.setItem(STORAGE_KEYS.CUSTOM_QS, JSON.stringify(questionBank));
    e.target.reset();
    renderDashboard();
    showToast("Question added to your bank!");
  });

  $("exportBankBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(questionBank, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "examprep_200_questions.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  $("importBankInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed) || !parsed[0]?.question) throw new Error("Bad format");
        questionBank = parsed;
        localStorage.setItem(STORAGE_KEYS.CUSTOM_QS, JSON.stringify(questionBank));
        renderDashboard();
        showToast(`Imported ${parsed.length} questions!`);
      } catch {
        showToast("Invalid JSON question bank file.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  $("resetBankBtn").addEventListener("click", () => {
    if (!confirm("Reset question bank back to the default 200 questions?")) return;
    questionBank = [...DEFAULT_QUESTIONS];
    localStorage.removeItem(STORAGE_KEYS.CUSTOM_QS);
    renderDashboard();
    showToast("Question bank reset to default 200 questions.");
  });

  document.addEventListener("keydown", (e) => {
    if (!exam || exam.paused) return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    const key = e.key.toLowerCase();
    if (["1", "a"].includes(key)) selectOption(0);
    else if (["2", "b"].includes(key)) selectOption(1);
    else if (["3", "c"].includes(key)) selectOption(2);
    else if (["4", "d"].includes(key)) selectOption(3);
    else if (e.key === "ArrowRight") $("nextQBtn").click();
    else if (e.key === "ArrowLeft") $("prevQBtn").click();
    else if (key === "f") $("flagBtn").click();
    else if (key === "k") $("calcModal").classList.toggle("hidden");
    else if (key === "n") $("scratchModal").classList.toggle("hidden");
  });
}

/* ==================== BOOTSTRAP ==================== */
upgradeExistingDOM();
loadStorage();
applyPrefs();
initEvents();
renderDashboard();