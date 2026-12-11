/* Board questions linked to each pager scenario (data/pages.js). Each one takes the idea behind
   the page one step further, toward board level. Written for the simulator; review with faculty.
   Format: SCENARIO_ID: [{sit: real-life situation, q: board question, a: correct answer, w: [three wrong answers], why: explanation}] */
window.PAGER_BOARD = {
  B1:[
    {sit:'At 2 AM the core lab calls you with a potassium of 6.8 on a patient in the ICU. You phone the nurse to pass it on.', q:'A critical value given by phone must be ______ by the person receiving it.', a:'read back', w:['signed for','faxed back','repeated the next day'], why:'Read-back of verbal and telephone results is a patient safety requirement (Joint Commission, CAP).'},
    {sit:'A nurse asks you to confirm a result "for the patient in bed 12". Before you discuss it, you check who the patient is.', q:'The minimum number of patient identifiers required before acting on a result or transfusing is ______.', a:'two', w:['one','three','four'], why:'Two identifiers (e.g., name and date of birth or MRN); never the room or bed number.'}
  ],
  B2:[
    {sit:'Your first week on call, three of your pages are about specimens: one unlabeled, one hemolyzed, one sent in the wrong tube.', q:'Most laboratory errors occur in the ______ phase.', a:'preanalytic', w:['analytic','postanalytic','interpretive'], why:'Collection, labeling and transport account for most errors (often quoted as 60–70%).'},
    {sit:'A nurse asks why a sample was rejected "before it was even tested". You explain where in the testing process the problem happened.', q:'Specimen collection, labeling and transport belong to the ______ phase of testing.', a:'preanalytic', w:['analytic','postanalytic','validation'], why:'Analytic is the measurement itself; postanalytic is reporting and interpretation.'}
  ],
  B3:[
    {sit:'The blood bank calls: a type and screen tube is labeled with one patient\'s name, and the requisition has another\'s.', q:'The most common cause of an ABO-incompatible transfusion is ______.', a:'a patient identification error', w:['a reagent failure','an antibody misidentification','an analyzer error'], why:'Wrong blood in tube and bedside identification errors drive most ABO mistransfusions.'},
    {sit:'Specimen receiving has a mislabeled tube from the OR. The surgeon says it cannot be collected again.', q:'Which mislabeled specimen is most likely to qualify for an "irretrievable specimen" exception?', a:'cerebrospinal fluid', w:['a basic metabolic panel','a CBC','a lipid panel'], why:'Exceptions exist for specimens that cannot be recollected without harm or invasive procedures.'}
  ],
  B4:[
    {sit:'The tech calls about a hemoglobin of 6.2 on a patient whose value was 12.8 this morning, with no bleeding reported.', q:'A delta check compares a patient\'s result with ______.', a:'their own previous result', w:['the reference interval','another patient\'s result','the QC material'], why:'A large unexplained change flags a possible wrong-patient sample or contamination.'},
    {sit:'While the main analyzer is down, the tech mentions that this morning\'s QC was already drifting.', q:'Levey-Jennings charts plot ______ over time.', a:'quality control results', w:['patient results','turnaround times','rejection rates'], why:'Westgard rules are applied to QC data on Levey-Jennings charts.'}
  ],
  B5:[
    {sit:'A caller says she is the patient\'s daughter and asks for her mother\'s lymph node biopsy result.', q:'The U.S. law that protects the privacy of health information is ______.', a:'HIPAA', w:['CLIA','EMTALA','OSHA'], why:'HIPAA governs protected health information; CLIA governs laboratory testing quality.'},
    {sit:'The next morning your program director reviews the call with you, and the conversation turns to how lab testing is regulated.', q:'The federal law that sets quality standards for all U.S. clinical laboratory testing is ______.', a:'CLIA', w:['HIPAA','EMTALA','ADA'], why:'CLIA \'88 categorizes tests by complexity and sets personnel, QC and proficiency testing rules.'}
  ],
  B6:[
    {sit:'Your pager shows two messages: the blood bank reports an ED massive transfusion activation, and a floor asks about a vitamin D tube.', q:'Massive transfusion is classically defined as about ______ or more red cell units in 24 hours in an adult.', a:'10', w:['2','4','50'], why:'Roughly one blood volume; other definitions use units per hour.'},
    {sit:'The trauma team has given 6 red cell units and keeps asking only for more red cells.', q:'Massive transfusion protocols aim for a plasma:platelet:red cell ratio near ______.', a:'1:1:1', w:['1:2:4','1:1:10','4:1:1'], why:'Balanced resuscitation limits dilutional coagulopathy.'}
  ],
  B7:[
    {sit:'A specimen cracked in the pneumatic tube and blood sprayed the receiving station. A tech wiped it up without gloves.', q:'The OSHA standard requiring exposure control plans and PPE for blood is the ______ Standard.', a:'Bloodborne Pathogens', w:['Hazard Communication','Formaldehyde','Respiratory Protection'], why:'It also requires offering hepatitis B vaccination to exposed staff.'},
    {sit:'While cleaning the spill, the tech was stuck by a needle left in a bag from a patient known to have HIV.', q:'HIV post-exposure prophylaxis should start as soon as possible and no later than ______ after exposure.', a:'72 hours', w:['7 days','2 weeks','1 month'], why:'Effectiveness falls with time; ideally start within hours.'}
  ],
  T1:[
    {sit:'The ED needs blood now for a hypotensive trauma patient with no type and screen. You release uncrossmatched red cells.', q:'Group O RhD-negative red cells are the universal red cell donor because they lack ______.', a:'A, B and D antigens', w:['anti-A and anti-B','all HLA antigens','all plasma proteins'], why:'No A, B or D antigens on the cells for recipient antibodies to attack.'},
    {sit:'The same trauma patient now needs plasma before any type is known.', q:'The universal donor group for plasma is ______.', a:'AB', w:['O','A','B'], why:'Group AB plasma contains neither anti-A nor anti-B.'}
  ],
  T2:[
    {sit:'Thirty minutes into a red cell transfusion, the patient\'s temperature rises from 37.2 to 38.6 °C with chills. The workup shows no hemolysis.', q:'Leukoreduction lowers the rate of febrile non-hemolytic reactions because it removes donor ______.', a:'white cells', w:['red cells','platelets','plasma proteins'], why:'White cells release cytokines during storage and are targets for recipient HLA antibodies.'},
    {sit:'A patient spikes a temperature of 39.5 °C with rigors and hypotension 15 minutes into a platelet transfusion.', q:'Bacterial contamination is most common in ______ because they are stored at room temperature.', a:'platelets', w:['red cells','plasma','cryoprecipitate'], why:'Platelets are stored at 20–24 °C, which lets bacteria grow.'}
  ],
  T3:[
    {sit:'During a plasma transfusion, a patient develops wheezing, lip swelling and a blood pressure of 82/50 within minutes.', q:'Anaphylactic transfusion reactions are classically linked to recipient ______ deficiency with antibodies to it.', a:'IgA', w:['IgG','IgM','C1 esterase inhibitor'], why:'Haptoglobin deficiency is another cause, especially in East Asian patients.'},
    {sit:'Weeks later, the same patient needs plasma again, and the workup confirmed anti-IgA.', q:'A patient with anti-IgA who needs plasma should receive plasma from ______ donors.', a:'IgA-deficient', w:['group O','CMV-negative','irradiated'], why:'Cellular products can instead be washed to remove plasma.'}
  ],
  T4:[
    {sit:'The new sample types as group A, but last month\'s record says group O. You are checking how the type was done.', q:'ABO forward typing tests the patient\'s red cells with ______.', a:'anti-A and anti-B reagents', w:['A1 and B reagent cells','donor plasma','Coombs reagent only'], why:'Reverse typing tests the patient\'s plasma against A1 and B cells; the two must agree.'},
    {sit:'A patient is typed as group O and the tech double-checks the reverse type.', q:'A group O patient\'s plasma normally contains ______.', a:'anti-A and anti-B', w:['no ABO antibodies','anti-A only','anti-B only'], why:'Naturally occurring ABO antibodies (Landsteiner\'s rule) make ABO errors so dangerous.'}
  ],
  T5:[
    {sit:'A patient for surgery has a positive antibody screen. The tech says the antibody looks weak and could be a Kidd antibody.', q:'Which antibody is notorious for delayed hemolytic reactions because it can drop to undetectable levels?', a:'anti-Jka', w:['anti-A','anti-M','anti-Lea'], why:'Kidd (Jka, Jkb) antibodies are evanescent and bind complement.'},
    {sit:'The antibody identification panel shows reactivity only at the antiglobulin (AHG) phase at 37 °C.', q:'Clinically significant red cell alloantibodies reacting at 37 °C and AHG are usually ______.', a:'IgG', w:['IgM','IgA','IgE'], why:'IgG antibodies cross the placenta and cause delayed hemolysis; most IgM cold antibodies are not significant.'}
  ],
  T6:[
    {sit:'Within an hour of plasma, a patient becomes hypoxic with bilateral infiltrates, fever and a low blood pressure.', q:'TRALI is most often caused by donor antibodies against recipient ______ antigens.', a:'HLA or neutrophil (HNA)', w:['ABO','Rh','platelet-specific'], why:'Plasma-rich products from previously pregnant female donors were a major source; mitigation reduced cases.'},
    {sit:'Halfway through a unit, a patient with heart failure becomes short of breath with a blood pressure of 170/95.', q:'A high BNP or NT-proBNP and a response to diuretics favor ______.', a:'TACO', w:['TRALI','anaphylaxis','a septic reaction'], why:'TACO is hydrostatic pulmonary edema; TRALI is non-cardiogenic.'}
  ],
  T7:[
    {sit:'A nurse asks if red cells can run on the same line as lactated Ringer\'s.', q:'Citrate anticoagulates blood products by chelating ______.', a:'calcium', w:['potassium','iron','sodium'], why:'That is why calcium-containing fluids such as lactated Ringer\'s should not share the line.'},
    {sit:'A trauma patient has received 15 units of red cells and plasma in two hours and now has perioral tingling and a prolonged QT.', q:'Rapid massive transfusion of citrated products can cause ______.', a:'hypocalcemia', w:['hypercalcemia','hypoglycemia','hyponatremia'], why:'Citrate binds ionized calcium; the liver normally clears it.'}
  ],
  T8:[
    {sit:'A red cell unit has sat at the bedside for 5 hours. The nurse asks how long red cells normally last in storage.', q:'Red cells stored in additive solution (AS-1, AS-3, AS-5) expire after ______ days.', a:'42', w:['5','21','365'], why:'CPDA-1 red cells last 35 days; platelets about 5–7 days.'},
    {sit:'The blood bank is low on platelets and the tech explains how platelets are stored.', q:'Platelets are stored at ______ with gentle agitation.', a:'20–24 °C', w:['1–6 °C','−18 °C','37 °C'], why:'Cold storage damages conventional platelet function and shortens survival.'}
  ],
  T9:[
    {sit:'A family asks for a directed donation from the patient\'s brother.', q:'Transfusion-associated graft-versus-host disease is prevented by ______ cellular components.', a:'irradiating', w:['leukoreducing','washing','warming'], why:'Irradiation stops donor lymphocytes dividing; leukoreduction is not enough.'},
    {sit:'The surgeon asks why blood from a relative must be treated differently.', q:'TA-GVHD is a particular risk when the donor is ______.', a:'a blood relative', w:['an unrelated volunteer','group O','a repeat donor'], why:'A donor homozygous for an HLA haplotype the recipient shares is not recognized as foreign.'}
  ],
  C1:[
    {sit:'Core lab calls: potassium 6.9 with a high hemolysis index; yesterday it was 4.1.', q:'Which analyte is NOT falsely increased by in vitro hemolysis?', a:'sodium', w:['potassium','LDH','AST'], why:'Red cells hold much more K, LDH, AST, phosphate and magnesium than plasma; sodium is lower inside cells.'},
    {sit:'A patient with a platelet count of 1,200 × 10⁹/L has a serum potassium of 6.2 but no ECG changes.', q:'Serum potassium is normally slightly ______ than plasma potassium.', a:'higher', w:['lower','exactly equal to','unrelated to'], why:'Platelets release potassium as the sample clots; very high platelet counts exaggerate this (pseudohyperkalemia).'}
  ],
  C2:[
    {sit:'Results from a line draw: sodium 152, chloride 125, everything else lower than this morning.', q:'Contamination with normal saline raises ______ and chloride and dilutes everything else.', a:'sodium', w:['potassium','glucose','calcium'], why:'0.9% saline contains 154 mEq/L each of sodium and chloride.'},
    {sit:'The ICU resident asks you to help interpret a metabolic acidosis: Na 140, Cl 104, HCO3 12.', q:'The anion gap is calculated as ______.', a:'Na − (Cl + HCO3)', w:['Na + K + Cl','Cl − HCO3','Na − Cl'], why:'Normal is roughly 8–12 mEq/L without potassium, depending on the method.'}
  ],
  C3:[
    {sit:'An outpatient sample sat unspun for 6 hours and the glucose is 38 mg/dL.', q:'To limit glycolysis when processing will be delayed, glucose is collected in a ______ tube.', a:'sodium fluoride (gray top)', w:['EDTA (lavender top)','lithium heparin (green top)','sodium citrate (blue top)'], why:'Fluoride inhibits enolase, though it takes 1–2 hours to work fully.'},
    {sit:'An outpatient clinic asks what glucose result makes the diagnosis of diabetes.', q:'A fasting plasma glucose diagnostic of diabetes is ≥ ______ mg/dL.', a:'126', w:['100','140','300'], why:'Other criteria: HbA1c ≥ 6.5%, 2-hour OGTT ≥ 200, or random ≥ 200 with symptoms.'}
  ],
  C4:[
    {sit:'The team asks to add an ammonia to this morning\'s chemistry sample.', q:'Ammonia samples are put on ice because ammonia ______ in the tube.', a:'rises', w:['falls','is perfectly stable','precipitates'], why:'Ongoing deamination in the sample generates ammonia.'},
    {sit:'A lactate drawn in the ED sat on the counter for 2 hours before it was spun.', q:'A lactate sample left unspun at room temperature will read ______.', a:'falsely high', w:['falsely low','unchanged','as zero'], why:'Red and white cells keep making lactate by glycolysis.'}
  ],
  C5:[
    {sit:'A diabetic patient has a sodium of 129 with a glucose of 600 mg/dL. The team asks if the sodium is real.', q:'In hyperglycemia, each 100 mg/dL of glucose above normal lowers measured sodium by about ______ mEq/L.', a:'1.6', w:['0.2','5','10'], why:'Water shifts out of cells; some sources use 2.4 at higher glucose levels.'},
    {sit:'A patient admitted with a sodium of 112 is corrected to 128 within 24 hours, and then becomes confused with quadriparesis.', q:'Correcting chronic hyponatremia too quickly risks ______.', a:'osmotic demyelination', w:['cerebral edema','hyperkalemia','rhabdomyolysis'], why:'Cerebral edema is the risk of correcting chronic hypernatremia too fast.'}
  ],
  C6:[
    {sit:'The ED calls about an acetaminophen overdose and asks about treatment.', q:'The antidote for acetaminophen poisoning is ______.', a:'N-acetylcysteine', w:['naloxone','flumazenil','fomepizole'], why:'NAC replenishes glutathione; it is most effective within 8 hours of ingestion.'},
    {sit:'The ED resident asks why acetaminophen damages the liver only in overdose.', q:'Acetaminophen liver injury is caused by the toxic metabolite ______.', a:'NAPQI', w:['NAPA','glutathione','acetaldehyde'], why:'NAPQI is made by CYP2E1 and detoxified by glutathione.'}
  ],
  C7:[
    {sit:'A milky sample gives a sodium of 126 on the main chemistry analyzer and 139 on the blood gas analyzer.', q:'Indirect ISE methods are affected by lipemia because they ______ the sample before measuring.', a:'dilute', w:['heat','freeze','centrifuge'], why:'Lipids displace water, so a diluted sample under-reports sodium per volume of plasma water.'},
    {sit:'The tech asks how to get usable results from the grossly lipemic sample.', q:'Lipemia is commonly removed before testing by ______.', a:'ultracentrifugation', w:['refrigeration','adding EDTA','vortexing'], why:'High-speed centrifugation floats the lipoproteins off.'}
  ],
  C8:[
    {sit:'A well patient has potassium 9.8 and calcium 3.1. You suspect the tubes were filled in the wrong order.', q:'In the standard order of draw, EDTA (lavender) tubes come ______ serum and heparin tubes.', a:'after', w:['before','at the same time as','instead of'], why:'Order: blood cultures, citrate, serum, heparin, EDTA, fluoride.'},
    {sit:'The phlebotomy supervisor asks you which tubes should be drawn first.', q:'The first tubes collected in the order of draw are ______.', a:'blood culture bottles', w:['EDTA tubes','fluoride tubes','heparin tubes'], why:'Sterile samples first, to avoid contaminating them.'}
  ],
  C9:[
    {sit:'In the ICU, fingerstick glucose values are consistently lower than the lab\'s on a patient with polycythemia.', q:'A high hematocrit makes many glucose meters read falsely ______.', a:'low', w:['high','unchanged','as an error only'], why:'Less plasma reaches the strip; a low hematocrit has the opposite effect.'},
    {sit:'A patient with sickle cell disease has an HbA1c of 4.8% but fasting glucose values around 180 mg/dL.', q:'HbA1c reads falsely low when red cell survival is shortened, as in ______.', a:'hemolytic anemia', w:['iron deficiency','asplenia','B12 deficiency'], why:'Younger red cells have had less time to be glycated; the others lengthen survival or raise HbA1c.'}
  ],
  M1:[
    {sit:'A blood culture grows gram-positive cocci in clusters. The lab is identifying the organism.', q:'Staphylococcus aureus is separated from coagulase-negative staphylococci by a positive ______ test.', a:'coagulase', w:['catalase','oxidase','bile solubility'], why:'All staphylococci are catalase positive.'},
    {sit:'The organism is S. aureus. The rapid molecular panel reports a resistance gene.', q:'Methicillin resistance in S. aureus is due to the ______ gene, which encodes PBP2a.', a:'mecA', w:['vanA','blaKPC','erm'], why:'PBP2a has low affinity for beta-lactams.'}
  ],
  M2:[
    {sit:'A CSF Gram stain shows gram-negative diplococci. The isolate grows on chocolate agar.', q:'Neisseria meningitidis produces acid from ______.', a:'glucose and maltose', w:['glucose only','lactose only','sucrose only'], why:'N. gonorrhoeae uses glucose only.'},
    {sit:'The same patient\'s roommate and the intubating resident ask whether they need treatment.', q:'Close contacts of a patient with meningococcal meningitis should be offered ______.', a:'antibiotic prophylaxis', w:['no treatment','IVIG','a tuberculin test'], why:'Rifampin, ciprofloxacin or ceftriaxone, arranged with public health.'}
  ],
  M3:[
    {sit:'A patient with diarrhea has a positive C. difficile test, and the team asks how the organism causes disease.', q:'Clostridioides difficile causes colitis through toxins ______.', a:'TcdA and TcdB', w:['Shiga toxins 1 and 2','cholera toxin A and B','exfoliatins A and B'], why:'Toxin B is the main virulence factor; binary toxin is in some hypervirulent strains.'},
    {sit:'The C. difficile PCR is positive but the toxin immunoassay is negative, and the patient has had 2 loose stools.', q:'A positive C. difficile PCR with a negative toxin immunoassay most often means ______.', a:'colonization or low toxin', w:['definite severe colitis','a lab error','a different organism'], why:'PCR detects the toxin gene, not active toxin; many labs use a two-step algorithm.'}
  ],
  M4:[
    {sit:'Two blood culture sets were drawn with about 3 mL in each bottle and both are negative.', q:'The single most important factor for blood culture sensitivity is ______.', a:'the volume of blood cultured', w:['the time of day','the bottle brand','the patient\'s age'], why:'Adults: 20–30 mL per set (8–10 mL per bottle).'},
    {sit:'Many ED blood cultures are growing coagulase-negative staph in one bottle only. Quality wants a target.', q:'Blood culture contamination rates are usually expected to stay below ______.', a:'3%', w:['10%','20%','50%'], why:'Newer targets aim for 1% or less.'}
  ],
  M5:[
    {sit:'A slow-growing gram-negative coccobacillus from a blood culture was opened on the open bench. Brucella is suspected.', q:'Suspected Brucella or Francisella isolates should be worked up only in a ______.', a:'biological safety cabinet', w:['chemical fume hood','clean bench','open bench'], why:'Both cause laboratory-acquired infections through aerosols.'},
    {sit:'The micro tech asks where to send the suspicious isolate.', q:'Sentinel laboratories refer suspected select agents to the ______.', a:'Laboratory Response Network', w:['FDA','manufacturer','College of American Pathologists'], why:'LRN reference labs confirm and notify public health.'}
  ],
  M6:[
    {sit:'An ED urine culture from a clean catch grows a single gram-negative rod.', q:'The classic threshold for a urinary tract infection in a clean-catch urine is ≥ ______ CFU/mL of one uropathogen.', a:'100,000', w:['10','100','10,000,000'], why:'Lower thresholds apply to catheter specimens and symptomatic patients.'},
    {sit:'The urine dipstick is nitrite negative but the culture grows Enterococcus.', q:'A positive urine nitrite indicates bacteria that ______.', a:'reduce nitrate', w:['produce urease','ferment lactose','produce catalase'], why:'Most Enterobacterales reduce nitrate; enterococci and staphylococci usually do not.'}
  ],
  M7:[
    {sit:'A sputum is rejected for many squamous cells. The repeat sample has many neutrophils and few squamous cells.', q:'An acceptable sputum has fewer than about ______ squamous epithelial cells per low-power field.', a:'10', w:['100','500','1,000'], why:'Many neutrophils with few squamous cells indicates a lower respiratory sample.'},
    {sit:'The patient has pneumonia, hyponatremia and diarrhea, and Legionella is suspected.', q:'Legionella is cultured on ______ agar.', a:'BCYE', w:['MacConkey','Thayer-Martin','blood'], why:'Buffered charcoal yeast extract: it needs L-cysteine and iron, supplied in BCYE.'}
  ],
  M8:[
    {sit:'A returning traveler\'s thin smear shows many small ring forms, some cells with two rings, and crescent-shaped forms.', q:'Banana-shaped gametocytes are characteristic of Plasmodium ______.', a:'falciparum', w:['vivax','ovale','malariae'], why:'P. falciparum also shows multiple small rings per cell and high parasitemia.'},
    {sit:'Another traveler\'s smear shows enlarged infected red cells with fine red-staining dots.', q:'Enlarged red cells with Schüffner\'s dots suggest Plasmodium ______.', a:'vivax', w:['falciparum','malariae','knowlesi'], why:'P. vivax and P. ovale infect young red cells and can relapse from liver hypnozoites.'}
  ],
  M9:[
    {sit:'The ICU asks for susceptibilities on a gram-negative rod from a blood culture.', q:'The lowest antibiotic concentration that prevents visible growth is the ______.', a:'MIC', w:['MBC','AUC','Cmax'], why:'The MIC is compared with breakpoints to call susceptible, intermediate or resistant.'},
    {sit:'The E. coli is resistant to ceftriaxone but susceptible to meropenem.', q:'ESBL-producing Enterobacterales are typically resistant to ______ but remain susceptible to carbapenems.', a:'third-generation cephalosporins', w:['glycopeptides such as vancomycin','polymyxins such as colistin','all carbapenems including meropenem'], why:'Carbapenem resistance points to carbapenemases such as KPC.'}
  ],
  K1:[
    {sit:'A PTT over 150 seconds was drawn from the arm with a heparin drip.', q:'Unfractionated heparin works mainly by potentiating ______.', a:'antithrombin', w:['protein C','plasmin','vitamin K'], why:'Heparin–antithrombin inactivates thrombin and factor Xa.'},
    {sit:'The PTT is very prolonged. The tech wonders whether heparin is in the sample or the fibrinogen is low.', q:'The reptilase time is NOT prolonged by ______.', a:'heparin', w:['low fibrinogen','dysfibrinogenemia','high fibrin degradation products'], why:'Reptilase cleaves fibrinogen directly and is insensitive to heparin, unlike the thrombin time.'}
  ],
  K2:[
    {sit:'An underfilled blue top was rejected and the nurse asks why the tube matters so much.', q:'Coagulation samples are collected in ______ sodium citrate.', a:'3.2%', w:['10%','0.9%','38%'], why:'Nine parts blood to one part citrate.'},
    {sit:'A newborn with a hematocrit of 65% has a prolonged PT and PTT on a correctly filled tube.', q:'When the hematocrit is above 55%, the citrate volume in the tube should be ______.', a:'reduced', w:['increased','left unchanged','doubled'], why:'Less plasma means relatively too much citrate, falsely prolonging clotting times.'}
  ],
  K3:[
    {sit:'A patient on warfarin has an INR of 6.5. The team asks how warfarin works.', q:'Warfarin inhibits vitamin K epoxide ______ (VKORC1).', a:'reductase', w:['oxidase','synthase','hydrolase'], why:'Without reduced vitamin K, factors II, VII, IX and X are not carboxylated.'},
    {sit:'Two days after starting warfarin, the INR is already 2.0. The team thinks the patient is fully anticoagulated.', q:'The PT rises first on warfarin because factor ______ has the shortest half-life.', a:'VII', w:['II','IX','X'], why:'Factor VII half-life is about 6 hours; full anticoagulation needs factor II to fall (days).'}
  ],
  K4:[
    {sit:'A patient with no bleeding history has a prolonged PTT that does not correct on mixing.', q:'In a patient who is not bleeding, the most common cause of a prolonged PTT that does not correct on mixing is ______.', a:'lupus anticoagulant', w:['factor VIII deficiency','factor IX deficiency','vitamin K deficiency'], why:'Lupus anticoagulants are associated with thrombosis, not bleeding.'},
    {sit:'A young boy with knee bleeding has a prolonged PTT that corrects on mixing.', q:'Hemophilia A is a deficiency of factor ______.', a:'VIII', w:['IX','XI','XII'], why:'Hemophilia B is factor IX; both are X-linked.'}
  ],
  K5:[
    {sit:'A septic patient has low platelets, low fibrinogen and a prolonged PT and PTT.', q:'In DIC, the D-dimer is typically ______.', a:'increased', w:['decreased','normal','undetectable'], why:'Ongoing clotting and fibrinolysis generate cross-linked fibrin fragments.'},
    {sit:'The same patient starts bleeding, with a fibrinogen of 70 mg/dL.', q:'The blood product given mainly to replace fibrinogen is ______.', a:'cryoprecipitate', w:['platelets','albumin','red cells'], why:'Cryoprecipitate is rich in fibrinogen, factor VIII, factor XIII and von Willebrand factor.'}
  ],
  K6:[
    {sit:'A patient took apixaban yesterday and needs a spinal anesthetic.', q:'Apixaban and rivaroxaban directly inhibit factor ______.', a:'Xa', w:['IIa','VIIa','XIIIa'], why:'Andexanet alfa is their specific reversal agent.'},
    {sit:'Another patient on dabigatran needs emergency surgery.', q:'Dabigatran directly inhibits ______.', a:'thrombin', w:['factor Xa','factor VIIa','plasmin'], why:'Idarucizumab reverses it; the thrombin time is very sensitive to dabigatran.'}
  ],
  K7:[
    {sit:'A patient with delayed bleeding after surgery has a normal PT, PTT, fibrinogen and platelet count.', q:'Factor XIII deficiency causes bleeding with a ______ PT and PTT.', a:'normal', w:['prolonged','markedly shortened','unmeasurable'], why:'Factor XIII cross-links fibrin after the clot forms, which screening tests do not measure.'},
    {sit:'The coag tech explains what the PT and PTT each test.', q:'The PT tests the ______ pathways.', a:'extrinsic and common', w:['intrinsic and common','fibrinolytic','contact'], why:'The PTT tests the intrinsic and common pathways.'}
  ],
  K8:[
    {sit:'Seven days into heparin, platelets fell from 180 to 70.', q:'HIT antibodies recognize complexes of heparin and ______.', a:'platelet factor 4', w:['antithrombin','factor Xa','von Willebrand factor'], why:'IgG against PF4–heparin activates platelets through FcγRIIa.'},
    {sit:'The PF4/heparin ELISA is weakly positive and the team wants confirmation.', q:'The confirmatory functional test for HIT is the ______.', a:'serotonin release assay', w:['PF4 ELISA','PFA-100','ristocetin cofactor assay'], why:'The ELISA is sensitive but less specific; functional assays confirm.'}
  ],
  H1:[
    {sit:'Platelets are 22 with clumps; yesterday they were 240. The smear also shows platelets stuck around neutrophils.', q:'In EDTA-dependent pseudothrombocytopenia, platelets may also cluster around neutrophils, called platelet ______.', a:'satellitism', w:['rouleaux','phagocytosis','agglutination'], why:'Both clumping and satellitism are in vitro EDTA effects.'},
    {sit:'The repeat in a citrate tube reads 200 on the analyzer.', q:'A platelet count from a sodium citrate tube is multiplied by about ______ to correct for dilution.', a:'1.1', w:['2','10','0.5'], why:'One part citrate to nine parts blood.'}
  ],
  H2:[
    {sit:'A new patient has a white count of 85 with many blasts containing granules and Auer rods.', q:'Cells packed with bundles of Auer rods in APL are called ______ cells.', a:'faggot', w:['smudge','target','hairy'], why:'Hypergranular promyelocytes with Auer rod bundles are typical of APL.'},
    {sit:'The patient in that case has a fibrinogen of 80 mg/dL and is oozing from IV sites.', q:'The main early cause of death in APL is ______.', a:'bleeding from coagulopathy', w:['tumor lysis','infection','hyperviscosity'], why:'DIC and hyperfibrinolysis; ATRA is started as soon as APL is suspected.'}
  ],
  H3:[
    {sit:'Platelets 18, hemoglobin 7, many schistocytes, normal PT and PTT.', q:'TTP is caused by severe deficiency of ______.', a:'ADAMTS13', w:['factor VIII','protein C','C1 inhibitor'], why:'Without ADAMTS13, ultra-large von Willebrand multimers cause platelet microthrombi.'},
    {sit:'The team wants a quick estimate of the chance this is TTP before ADAMTS13 results are back.', q:'The PLASMIC score estimates the probability of ______.', a:'TTP', w:['DIC','HIT','HUS'], why:'It predicts severe ADAMTS13 deficiency before the result is back.'}
  ],
  H4:[
    {sit:'The CBC shows an MCHC of 42 that corrects after warming the sample to 37 °C.', q:'Cold agglutinins are usually ______ antibodies.', a:'IgM', w:['IgG','IgA','IgE'], why:'IgM binds red cells in the cold and fixes complement (DAT positive for C3).'},
    {sit:'A young adult with infectious mononucleosis develops anemia with red cell agglutination on the smear.', q:'Besides Mycoplasma pneumoniae, transient cold agglutinins classically follow ______ infection.', a:'EBV', w:['HSV','RSV','HPV'], why:'Infectious mononucleosis (often anti-i) and Mycoplasma (anti-I).'}
  ],
  H5:[
    {sit:'A bone marrow for karyotype arrives in an EDTA tube.', q:'Cytogenetics (karyotype) samples are collected in ______ heparin.', a:'sodium', w:['lithium','ammonium','no'], why:'Living cells must be cultured; EDTA and fixatives harm them.'},
    {sit:'Two PCR runs for the same patient: one crosses threshold at cycle 18, the other at cycle 32.', q:'In real-time PCR, a lower Ct (cycle threshold) means ______ starting target.', a:'more', w:['less','no','degraded'], why:'More template crosses the threshold in fewer cycles.'}
  ],
  H6:[
    {sit:'A marrow aspirate for flow cytometry was put in formalin by mistake.', q:'Flow cytometry needs ______ cells.', a:'viable', w:['formalin-fixed','frozen','decalcified'], why:'Surface antigens on intact live cells are stained with antibodies.'},
    {sit:'A bone marrow core biopsy is sent for histology and later molecular testing.', q:'Bone marrow core biopsies are ______ before sectioning.', a:'decalcified', w:['frozen','air-dried','refrigerated only'], why:'Acid decalcification can damage DNA; EDTA decalcification is gentler for molecular tests.'}
  ],
  H7:[
    {sit:'A child\'s smear shows many target cells and microcytosis with a normal iron panel.', q:'Target cells are typical of ______ and liver disease.', a:'thalassemia', w:['hereditary spherocytosis','DIC','lead poisoning'], why:'Excess membrane relative to hemoglobin creates the target shape.'},
    {sit:'A child with anemia and abdominal pain from an old house has coarse dots in the red cells.', q:'Coarse basophilic stippling is classically seen in ______ poisoning.', a:'lead', w:['carbon monoxide','iron','acetaminophen'], why:'Lead inhibits pyrimidine 5\'-nucleotidase, leaving ribosomal RNA aggregates.'}
  ],
  H8:[
    {sit:'A trauma patient\'s first hemoglobin in the ED, 20 minutes after injury, is 13.5 despite major bleeding.', q:'Immediately after an acute hemorrhage, the hemoglobin is often ______.', a:'near normal', w:['very low','very high','unmeasurable'], why:'It falls over hours as fluid moves into the vessels (or is given).'},
    {sit:'One week after a GI bleed, the team asks when the reticulocyte count should peak.', q:'After acute blood loss, the reticulocyte response peaks at about ______.', a:'7–10 days', w:['1 hour','1 day','3 months'], why:'Erythropoietin drives increased production over several days.'}
  ],
  H9:[
    {sit:'A spinal fluid sample has red cells in all tubes. After spinning, the supernatant is yellow.', q:'Xanthochromia is mainly due to ______ released as red cells break down.', a:'bilirubin', w:['fibrin','albumin','glucose'], why:'Oxyhemoglobin appears within hours, bilirubin later; it supports a true hemorrhage.'},
    {sit:'A CSF cell count shows 30 white cells per µL in a febrile adult.', q:'The normal adult CSF white cell count is up to about ______ cells/µL.', a:'5', w:['50','500','5,000'], why:'Higher counts suggest infection, inflammation or malignancy.'}
  ],
  G1:[
    {sit:'A new patient has blasts packed with granules, Auer rod bundles and a low fibrinogen. FISH is ordered.', q:'Acute promyelocytic leukemia is defined by the translocation ______.', a:'t(15;17)', w:['t(9;22)','t(8;21)','t(14;18)'], why:'t(15;17)(q24;q21) fuses PML and RARA; ATRA targets the RARA part.'},
    {sit:'The fellow asks why FISH can give an answer tonight when a karyotype cannot.', q:'Unlike a karyotype, FISH can be done on ______ cells.', a:'non-dividing', w:['frozen dead','formalin-free only','cultured skin'], why:'Interphase FISH does not need cells grown to metaphase in culture.'}
  ],
  G2:[
    {sit:'A CML patient\'s BCR::ABL1 rises from 0.05% to 0.2% IS.', q:'Major molecular response in CML is a BCR::ABL1 level of ______ or lower.', a:'0.1% IS', w:['1% IS','10% IS','0.5% IS'], why:'0.1% IS equals a 3-log reduction from the standardized baseline.'},
    {sit:'The clinic asks why the test needs an RNA-preserving tube.', q:'BCR::ABL1 monitoring measures the fusion ______ by quantitative RT-PCR.', a:'transcript', w:['protein','karyotype','antibody'], why:'Reverse transcription turns mRNA into cDNA, which is then amplified.'}
  ],
  G3:[
    {sit:'A patient had an allogeneic stem cell transplant and now needs germline testing.', q:'After an allogeneic transplant, the preferred germline sample is ______.', a:'cultured skin fibroblasts', w:['peripheral blood','bone marrow','a cheek swab'], why:'Blood and marrow are donor-derived; saliva holds white cells too.'},
    {sit:'The transplant team wants to know the percentage of donor cells in the marrow.', q:'Post-transplant chimerism is usually measured with ______.', a:'STR markers', w:['ABO typing','a CBC','HLA antibodies'], why:'Short tandem repeats differ between people and can be quantified.'}
  ],
  G4:[
    {sit:'The HIV team is about to start abacavir.', q:'Before abacavir, patients are screened for ______.', a:'HLA-B*57:01', w:['HLA-B*15:02','HLA-B27','CYP2D6'], why:'Carriers have a high risk of abacavir hypersensitivity; they should not receive it.'},
    {sit:'A cardiology patient starts clopidogrel after a stent, and pharmacy reviews genotypes.', q:'CYP2C19 poor metabolizers get ______ benefit from clopidogrel.', a:'less', w:['more','the same','faster'], why:'Clopidogrel is a prodrug activated by CYP2C19.'}
  ],
  G5:[
    {sit:'The EGFR panel on a lung adenocarcinoma comes back positive.', q:'The common sensitizing EGFR mutations are exon 19 deletions and ______.', a:'L858R', w:['T790M','V600E','G12C'], why:'T790M is the classic resistance mutation; V600E is BRAF; G12C is KRAS.'},
    {sit:'A bone biopsy for sequencing was decalcified before testing.', q:'Strong acid decalcification ______ DNA for sequencing.', a:'degrades', w:['improves','has no effect on','concentrates'], why:'Use EDTA decalcification when molecular testing may be needed.'}
  ],
  G6:[
    {sit:'A young patient with a DVT has a factor V Leiden test ordered.', q:'Factor V Leiden causes resistance to ______.', a:'activated protein C', w:['antithrombin','tissue plasminogen activator','heparin'], why:'The R506Q change removes a protein C cleavage site in factor V.'},
    {sit:'The same patient\'s sister is tested for the second common inherited thrombophilia.', q:'The prothrombin G20210A variant ______ prothrombin levels.', a:'raises', w:['lowers','does not change','abolishes'], why:'It lies in the 3\' untranslated region and increases prothrombin production.'}
  ]
};
