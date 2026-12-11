/* CP Pager Simulator — scenario bank (orientation level).
   Every scenario is deliberately BASIC: a first-week resident should be able to handle it with
   common sense plus one or two teaching points. Advanced material belongs in the question bank
   (index.html), not here.

   Grades for each option:
     best   = what we want a new resident to do (2 points)
     ok     = acceptable but incomplete (1 point)
     poor   = not harmful, but wastes time or misses the point (0 points)
     unsafe = could hurt a patient or a staff member (0 points + a safety flag)

   Generic on purpose. Anything marked [LOCAL] in a "local" note should be checked against your
   own institution's policy before the session (critical value list, emergency-release rules,
   who is called first, where things are logged).

   Scenario fields:
     id, day, title, from (who paged), time (pager clock), page (pager text),
     steps: [{ say: what the caller tells you, ask: the question to you, options: [{t, g, fb}] }],
     teach: [teaching points], escalate: when to call the attending, doc: what to log,
     local: what to check against local policy, deeper: [["Domain","Module"]] links into the bank
*/
window.PAGER = {
  days: [
    {key:'basics', name:'Call basics', label:'Day A', blurb:'How to return a page, what you own, privacy, triaging two pages, spills, when to call for help.', cats:['Call skills','Specimen problems','Lab operations and safety']},
    {key:'tm',     name:'Transfusion medicine', label:'Day B', blurb:'Emergency release, reactions, sample labeling, antibody delays, IV fluids, time limits, directed donation.', cats:['Emergencies','Transfusion reactions','Samples and testing','Giving blood']},
    {key:'chem',   name:'Clinical chemistry', label:'Day C', blurb:'Critical values, hemolysis, IV and EDTA contamination, lipemia, add-ons, fingerstick glucose, drug levels.', cats:['Critical values','Specimen problems','Interpreting results']},
    {key:'micro',  name:'Microbiology', label:'Day D', blurb:'Positive cultures, CSF Gram stains, malaria smears, specimen rejection, culture timelines, lab exposures.', cats:['Critical results','Specimen rejection','Collection and testing','Lab safety']},
    {key:'coag',   name:'Coagulation', label:'Day E', blurb:'Line draws, underfilled or clotted tubes, high INR, prolonged PTT, DOACs, HIT, DIC pattern.', cats:['Specimen problems','Critical values','Workup questions']},
    {key:'heme',   name:'Hematology', label:'Day F', blurb:'Smear requests, new leukemia, schistocytes, analyzer artifacts, critical hemoglobin, CSF counts, the right tube, molecular tests.', cats:['Analyzer artifacts','Urgent findings','Critical values','Specimens and body fluids','Molecular tests']}
  ],

  scenarios: [

  /* ======================= DAY 1 — CALL BASICS ======================= */
  {
    id:'B1', day:'basics', cat:'Call skills', title:'Your first page',
    from:'Unknown extension', time:'18:42',
    page:'PLS CALL 4-5521 RE LAB RESULT',
    steps:[
      { say:'You dial 4-5521. Someone picks up: "6 West, this is Dana."',
        ask:'What do you say first?',
        options:[
          {t:'"Hi, this is the pathology resident on call returning a page from this number. Who am I speaking with, and which patient is this about?"', g:'best',
           fb:'Name, role, why you are calling, then who they are and which patient. It sets up every call after it.'},
          {t:'"Someone paged me. What do you need?"', g:'ok',
           fb:'It works, but you have not said who you are, and you will still need their name, role and the patient.'},
          {t:'"Can you just tell me the result?"', g:'poor',
           fb:'You do not yet know who you are talking to or which patient. Results go to identified people about identified patients.'},
          {t:'Do not call back: the page did not say it was urgent.', g:'unsafe',
           fb:'Every page gets a call back, promptly. Many urgent pages look exactly like this one.'}
        ]},
      { say:'"I\'m Dana, the nurse for bed 12. The patient\'s potassium came back and I wanted to know what it means."',
        ask:'Before discussing the result, what do you confirm?',
        options:[
          {t:'Two patient identifiers (full name and date of birth or MRN), and which result and when it was drawn.', g:'best',
           fb:'Two identifiers every time. Beds change; names repeat.'},
          {t:'The bed number.', g:'poor',
           fb:'A bed number is not a patient identifier.'},
          {t:'Nothing; the nurse knows which patient she means.', g:'unsafe',
           fb:'Wrong-patient errors start exactly here.'},
          {t:'The attending\'s name.', g:'ok',
           fb:'Useful later, but identify the patient first.'}
        ]},
      { say:'"Got it. And should I give the patient extra potassium tonight?"',
        ask:'How do you answer?',
        options:[
          {t:'Explain what the lab result means and whether it is reliable, and say the treatment decision belongs to the patient\'s primary team; offer to talk to their physician.', g:'best',
           fb:'You own the lab result: is it valid, what does it mean, what else should be sent. The primary team owns the patient\'s treatment.'},
          {t:'"Yes, give 40 mEq."', g:'unsafe',
           fb:'You are not the treating physician and you have not examined the patient. Do not give orders for patients you are not managing.'},
          {t:'"That is not my problem."', g:'poor',
           fb:'True in part, but unhelpful. Point them to the right person and offer to talk to that person yourself.'},
          {t:'"Let me look it up and call you back tomorrow."', g:'poor',
           fb:'If you need to look something up, give a call-back time in minutes, not tomorrow.'}
        ]}
    ],
    teach:[
      'Open every call the same way: your name and role, then their name and role, then two patient identifiers.',
      'You answer for the lab: is the result real, what does it mean, what else should be sent. The primary team decides treatment.',
      'Every page gets a call back. If you cannot answer now, say when you will call back, and do it.'
    ],
    escalate:'Any time you are not sure, and any time a caller asks for something outside your role that could affect the patient tonight.',
    doc:'Time, caller name and role, callback number, patient (two identifiers), question, what you said, follow-up promised.',
    local:'[LOCAL] Where the on-call log lives, and whether it is paper, a shared file or the LIS.',
    deeper:[['Lab Management','Reporting and LIS']]
  },
  {
    id:'B2', day:'basics', cat:'Call skills', title:'A question you cannot answer',
    from:'ED physician', time:'23:10',
    page:'ED MD 4-2200 QUESTION ABOUT SEND OUT TEST PLS CALL',
    steps:[
      { say:'"We have a patient where neurology wants a paraneoplastic antibody panel sent tonight. Can we do that, and what tube?"',
        ask:'You have never heard of this test. What do you do?',
        options:[
          {t:'Say you will find out, give a time ("I\'ll call you back within 20 minutes"), then check the lab test directory and call the lab or the attending.', g:'best',
           fb:'Not knowing is normal in week one. Saying so, finding out and calling back on time is the job.'},
          {t:'Guess: "A red top should be fine."', g:'unsafe',
           fb:'Guessing the tube can mean a lost sample and a repeat draw, or a wrong result. Check first.'},
          {t:'Tell them to call back in the morning when the send-out lab is open.', g:'poor',
           fb:'It may well wait until morning, but you should find that out and tell them how to store the sample tonight.'},
          {t:'Tell them to call your attending directly.', g:'poor',
           fb:'You are the first call. Gather the facts, then call the attending yourself if you need to.'}
        ]},
      { say:'The test directory says the panel is a send-out, run on weekdays, serum, stable refrigerated for 7 days.',
        ask:'What do you tell the ED physician?',
        options:[
          {t:'Collect it tonight in the tube the directory lists, send it to the lab, it will be refrigerated and sent out on the next business day; results take days, so it will not help tonight.', g:'best',
           fb:'Clear, specific and sets expectations about turnaround.'},
          {t:'"It is a send-out, so it does not matter how you collect it."', g:'unsafe',
           fb:'Send-outs are often the fussiest about tube and storage.'},
          {t:'"We can run it STAT."', g:'unsafe',
           fb:'Do not promise what the lab cannot do.'},
          {t:'"Collect it whenever."', g:'ok',
           fb:'True, but give the tube and storage too.'}
        ]}
    ],
    teach:[
      'The lab test directory (tube, volume, stability, where it is run) answers most "how do I send this" pages.',
      'Give a call-back time and keep it.',
      'Send-out tests rarely change what happens tonight; say so, so the team is not waiting.'
    ],
    escalate:'If the directory is silent, the test is unusual, or the team insists it must run tonight.',
    doc:'The test, the advice given, and the call-back you made.',
    local:'[LOCAL] Link to the lab test directory and the after-hours send-out process.',
    deeper:[['Lab Management','Preanalysis'],['Lab Management','Utilization, workflow and finance']]
  },
  {
    id:'B3', day:'basics', cat:'Specimen problems', title:'Mislabeled specimen',
    from:'Core lab specimen receiving', time:'01:35',
    page:'SPEC RECEIVING 4-3100 MISLABELED SPEC NURSE ASKING TO RELABEL',
    steps:[
      { say:'Tech: "A chemistry tube came down with one patient\'s label on it and another patient\'s name on the requisition. The nurse wants to come down and fix the label."',
        ask:'What do you advise?',
        options:[
          {t:'Do not relabel. Reject the specimen per policy and ask for a new, correctly labeled collection.', g:'best',
           fb:'Nobody can be sure whose blood is in a mislabeled tube. A fresh, correctly labeled draw is the only safe fix for blood.'},
          {t:'Let the nurse relabel it if she is sure.', g:'unsafe',
           fb:'Being sure is not enough. Relabeling hides the error, and wrong-patient results cause harm.'},
          {t:'Run it but add a comment.', g:'unsafe',
           fb:'A comment does not make the result belong to the right patient.'},
          {t:'Run it under the name on the tube.', g:'unsafe',
           fb:'You still do not know whose blood it is.'}
        ]},
      { say:'Tech: "OK. What if it had been a spinal fluid sample instead?"',
        ask:'What is different?',
        options:[
          {t:'Irreplaceable specimens (CSF, tissue, some body fluids) may be accepted if the collector comes to the lab, confirms identity and signs for it, per policy, often with the attending involved and a comment on the report.', g:'best',
           fb:'Same principle, different balance: re-collecting CSF is invasive. Most labs have a written exception for irretrievable specimens.'},
          {t:'Exactly the same: reject it.', g:'ok',
           fb:'Safe, but you would be asking for a second lumbar puncture. Check the exception policy first.'},
          {t:'Anyone can relabel a CSF sample.', g:'unsafe',
           fb:'The exception is narrow and documented, never casual.'},
          {t:'Throw it away.', g:'unsafe',
           fb:'Never discard an irreplaceable sample while the question is open.'}
        ]}
    ],
    teach:[
      'Mislabeled or unlabeled blood: reject and recollect. Do not relabel.',
      'Irreplaceable specimens have a written exception, with sign-off and a comment on the report.',
      'Be kind to the caller: mislabeling is usually a system problem, not a bad person.'
    ],
    escalate:'Any irreplaceable specimen, and any pressure to bend the rule.',
    doc:'Specimen, what was wrong, the decision and who was told.',
    local:'[LOCAL] Specimen labeling and rejection policy, including the irretrievable specimen form.',
    deeper:[['Lab Management','Preanalysis']]
  },
  {
    id:'B4', day:'basics', cat:'Lab operations and safety', title:'Analyzer down',
    from:'Core lab tech', time:'03:05',
    page:'CORE LAB 4-3150 CHEM ANALYZER DOWN',
    steps:[
      { say:'Tech: "Our main chemistry analyzer just went down. The backup is running but slower. There is a backlog of about 40 samples, including ED."',
        ask:'What do you ask first?',
        options:[
          {t:'How long until the main line is back (service called?), how far behind the backup is, and whether STAT/ED samples are being run first.', g:'best',
           fb:'You need the size of the problem: expected delay, what is protected, what is at risk.'},
          {t:'"Just send everything out."', g:'poor',
           fb:'Send-out takes hours. The backup is usually faster.'},
          {t:'"Why did it break?"', g:'poor',
           fb:'Interesting, but not what matters at 3 AM.'},
          {t:'"Call me when it is fixed."', g:'ok',
           fb:'Possibly, if the delay is short. First make sure the ED and inpatient units are told.'}
        ]},
      { say:'Tech: "Service says at least two hours. ED results will be about 45 minutes late."',
        ask:'What do you do?',
        options:[
          {t:'Make sure ED and the inpatient units are told about the delay (the lab usually does this), make sure STATs are run first, and tell the lab supervisor or attending per policy.', g:'best',
           fb:'Clinicians can plan around a delay they know about. They cannot plan around one they do not know about.'},
          {t:'Nothing; the techs can handle it.', g:'ok',
           fb:'They often can, but a long downtime usually needs the supervisor and a heads-up to the clinical areas.'},
          {t:'Tell ED to stop ordering labs.', g:'unsafe',
           fb:'Not your call, and dangerous.'},
          {t:'Call every floor yourself.', g:'poor',
           fb:'There is usually a downtime notification process. Use it.'}
        ]}
    ],
    teach:[
      'Downtime: what is down, for how long, what is protected (STAT, ED), and who has been told.',
      'Know who the lab supervisor on call is.'
    ],
    escalate:'Long downtime, no backup, or delay affecting critical care.',
    doc:'Time down, expected recovery, who was told.',
    local:'[LOCAL] Downtime notification process and the supervisor on-call number.',
    deeper:[['Lab Management','Instrumentation and automation'],['Lab Management','Safety and emergency preparedness']]
  },

  /* ======================= DAY 2 — TRANSFUSION ======================= */
  {
    id:'T1', day:'tm', cat:'Emergencies', title:'Blood needed now',
    from:'ED trauma bay', time:'21:17',
    page:'ED TRAUMA 4-2299 NEED BLOOD NOW PT HYPOTENSIVE NO TYPE',
    steps:[
      { say:'Charge nurse: "Motor vehicle crash, BP 70/40, still bleeding. No type and screen yet. We need blood now."',
        ask:'What do you tell them?',
        options:[
          {t:'Use emergency-release (uncrossmatched) group O red cells per the protocol; the ordering physician signs the emergency release; draw a type and screen sample before the first unit goes in if at all possible.', g:'best',
           fb:'This is exactly what emergency release is for. The pre-transfusion sample lets the blood bank switch to type-specific blood fast.'},
          {t:'Wait for the type and screen to finish so the blood is crossmatched.', g:'unsafe',
           fb:'That takes about 45 minutes or more. A bleeding, hypotensive patient cannot wait.'},
          {t:'Give type-specific blood based on the patient\'s wallet card.', g:'unsafe',
           fb:'Never type a patient from a card or a history. Use group O until the lab has typed a sample.'},
          {t:'Tell them to call the attending.', g:'poor',
           fb:'Emergency release is pre-authorized by protocol so nobody has to wait for a phone call.'}
        ]},
      { say:'"Patient is a woman, about 25. Which O?"',
        ask:'Which red cells?',
        options:[
          {t:'Group O RhD-negative, because she could become pregnant later (anti-D can cause HDFN).', g:'best',
           fb:'O-negative is saved for females of childbearing potential and patients whose sex is unknown; most protocols give O-positive to males and older females.'},
          {t:'Group O RhD-positive; it does not matter.', g:'unsafe',
           fb:'If she forms anti-D, a future pregnancy may be at risk. Use O-negative unless supply forces otherwise and the attending agrees.'},
          {t:'AB red cells.', g:'unsafe',
           fb:'AB is the universal plasma donor, not the universal red cell donor.'},
          {t:'Group A red cells, the most common type.', g:'unsafe',
           fb:'If she is group O or B she will hemolyze them.'}
        ]},
      { say:'"They also want plasma. And she is still bleeding after 4 units."',
        ask:'What do you say?',
        options:[
          {t:'Emergency plasma is group AB (or low-titer group A, if your protocol allows). With ongoing bleeding the team should activate the massive transfusion protocol; tell the blood bank and your attending.', g:'best',
           fb:'AB plasma has no anti-A or anti-B, so it is compatible with every recipient. The MTP sends coolers of red cells, plasma and platelets in a set ratio.'},
          {t:'Group O plasma, since O is universal.', g:'unsafe',
           fb:'O plasma contains anti-A and anti-B. O is the universal red cell donor, AB the universal plasma donor.'},
          {t:'Keep ordering red cells one at a time.', g:'poor',
           fb:'Red cells alone dilute clotting factors and platelets. That is what the MTP prevents.'},
          {t:'Plasma has to wait for the type.', g:'poor',
           fb:'Emergency plasma is available before typing.'}
        ]}
    ],
    teach:[
      'Uncrossmatched blood: group O red cells, AB (or low-titer A) plasma.',
      'O-negative for females of childbearing potential and unknowns. O-positive is usually fine for males.',
      'Get a sample before transfusing if you can. Activate the MTP for ongoing massive bleeding.'
    ],
    escalate:'Every MTP activation, and any shortage of O-negative.',
    doc:'Time, patient, units released, who signed, MTP activation.',
    local:'[LOCAL] Emergency-release form, O-negative age/sex rule, low-titer A plasma, MTP cooler contents.',
    deeper:[['Transfusion','Massive transfusion and emergency release'],['Blood Groups','Genetics, immunology, ABO and H']]
  },
  {
    id:'T2', day:'tm', cat:'Transfusion reactions', title:'Fever during a transfusion',
    from:'RN, 7 East', time:'02:50',
    page:'7E RN 4-7712 PT FEVER DURING BLOOD TRANSFUSION',
    steps:[
      { say:'"My patient is 30 minutes into a unit of red cells. Temp went from 37.2 to 38.6 and he has chills."',
        ask:'What should the nurse do right now?',
        options:[
          {t:'Stop the transfusion, keep the IV open with normal saline, check vital signs, check the patient ID against the unit label, and call the patient\'s physician.', g:'best',
           fb:'Stop first, think second. A fever can be the first sign of a hemolytic or septic reaction.'},
          {t:'Slow the rate, give acetaminophen and continue.', g:'unsafe',
           fb:'You cannot yet tell a harmless febrile reaction from a dangerous one. Never continue a unit after a reaction like this.'},
          {t:'Finish the unit, then check vital signs.', g:'unsafe',
           fb:'If it is hemolytic, every extra milliliter makes it worse.'},
          {t:'Disconnect the bag and throw it out.', g:'unsafe',
           fb:'The blood bank needs the bag and tubing for the workup.'}
        ]},
      { say:'"Done. BP is normal. What do you need from us?"',
        ask:'What does the blood bank need?',
        options:[
          {t:'The bag and tubing, a post-transfusion blood sample (for a clerical check, a look for hemolysis, a DAT, and a repeat ABO/Rh), and a transfusion reaction report.', g:'best',
           fb:'That standard workup rules out the dangerous causes. If the clerical check, hemolysis check and DAT are negative, it is most likely a febrile non-hemolytic reaction.'},
          {t:'Nothing, it sounds like a febrile reaction.', g:'unsafe',
           fb:'A febrile non-hemolytic reaction is a diagnosis of exclusion.'},
          {t:'Only a blood culture of the patient.', g:'ok',
           fb:'The team may want one, but the blood bank needs its own workup too.'},
          {t:'A new type and screen only.', g:'poor',
           fb:'Part of it, but not enough.'}
        ]}
    ],
    teach:[
      'Any reaction: STOP, keep the line open with saline, check the ID, call the physician, send the bag and a sample to the blood bank.',
      'Fever ≥38 °C with a rise of ≥1 °C counts as a reaction.',
      'Culture the bag when there are rigors, a high fever or hypotension (concern for a septic reaction).'
    ],
    escalate:'Hypotension, dark urine, back pain, rigors, a high fever, or a clerical mismatch: call the attending now.',
    doc:'Patient, unit number, symptoms, vital signs, workup sent.',
    local:'[LOCAL] Transfusion reaction form and the reaction workup order set.',
    deeper:[['Transfusion','Transfusion reactions']]
  },
  {
    id:'T3', day:'tm', cat:'Transfusion reactions', title:'Hives during plasma',
    from:'RN, 5 North', time:'19:40',
    page:'5N 4-5503 PT HIVES DURING FFP',
    steps:[
      { say:'"A few hives on the chest during plasma. No trouble breathing, vital signs normal, no fever."',
        ask:'What do you advise?',
        options:[
          {t:'Pause the transfusion, have the team give an antihistamine; if the hives settle and nothing else develops, the same unit can usually be restarted. Report it to the blood bank.', g:'best',
           fb:'Mild hives alone is the one reaction where restarting the same unit is accepted practice.'},
          {t:'Stop and throw away the unit.', g:'poor',
           fb:'Not needed for mild hives alone, and plasma is a limited resource.'},
          {t:'Continue without pausing.', g:'ok',
           fb:'Pause and reassess first; hives can be the start of something bigger.'},
          {t:'This is anaphylaxis: call a code.', g:'poor',
           fb:'Not with these vital signs. But know the signs that would make it anaphylaxis.'}
        ]},
      { say:'Ten minutes later: "Now she has wheezing, lip swelling and BP 82/50."',
        ask:'What now?',
        options:[
          {t:'Stop the transfusion for good, the team treats it as anaphylaxis (epinephrine, rapid response), and call the transfusion medicine attending. Send the bag and a sample to the blood bank.', g:'best',
           fb:'This is anaphylaxis. Later workup may include IgA deficiency or haptoglobin deficiency, but treatment comes first.'},
          {t:'Another antihistamine and restart.', g:'unsafe',
           fb:'This is no longer a mild allergic reaction.'},
          {t:'Wait and see.', g:'unsafe',
           fb:'Anaphylaxis needs treatment now.'},
          {t:'Call in the morning.', g:'unsafe',
           fb:'Call the attending tonight.'}
        ]}
    ],
    teach:[
      'Mild hives only: pause, antihistamine, may restart the same unit.',
      'Wheezing, swelling or low blood pressure means anaphylaxis: stop for good and treat.'
    ],
    escalate:'Any severe allergic reaction.',
    doc:'Symptoms, actions, whether the unit was restarted.',
    local:'[LOCAL] Whether your policy allows restarting a unit after hives.',
    deeper:[['Transfusion','Transfusion reactions']]
  },
  {
    id:'T4', day:'tm', cat:'Samples and testing', title:'Wrong blood in tube?',
    from:'Blood bank tech', time:'04:20',
    page:'BLOOD BANK 4-3600 ABO DISCREPANCY CALL',
    steps:[
      { say:'Tech: "The new type and screen types as group A. Our record from last month says this patient is group O."',
        ask:'What do you think is most likely, and what do you do?',
        options:[
          {t:'Treat it as wrong blood in tube until proven otherwise: do not issue type-specific blood, ask for a new sample collected separately, and give group O red cells if blood is needed before it is resolved.', g:'best',
           fb:'A change in ABO type is almost always a collection error (someone else\'s blood in the tube). Transfusing on it can kill.'},
          {t:'Trust the new type; the old record must be wrong.', g:'unsafe',
           fb:'If the tube holds someone else\'s blood, group A red cells into a group O patient would cause an acute hemolytic reaction.'},
          {t:'Average the two: give group AB.', g:'unsafe',
           fb:'Blood typing does not work that way.'},
          {t:'Ignore it until morning.', g:'poor',
           fb:'The patient may need blood tonight. Get a new sample now.'}
        ]},
      { say:'Tech: "Should we tell the nurse\'s manager?"',
        ask:'What else?',
        options:[
          {t:'Yes: report it as an event per policy. It is a near miss the system needs to learn from, and other samples from that draw may be affected too.', g:'best',
           fb:'Wrong blood in tube often means two patients\' samples were swapped.'},
          {t:'No, it worked out.', g:'poor',
           fb:'Near misses are reported.'},
          {t:'Only if harm occurred.', g:'poor',
           fb:'Near misses are reported precisely so harm does not occur next time.'},
          {t:'Call the patient.', g:'poor',
           fb:'Not the right channel.'}
        ]}
    ],
    teach:[
      'An ABO change between samples means wrong blood in tube until proven otherwise.',
      'Many blood banks require two separately collected samples before issuing non-group-O red cells.',
      'Report near misses.'
    ],
    escalate:'Any ABO discrepancy on a patient who needs blood now.',
    doc:'Discrepancy, new sample requested, report filed.',
    local:'[LOCAL] Second-sample (ABO confirmation) policy and the event reporting system.',
    deeper:[['Transfusion','Pretransfusion testing'],['Blood Groups','Genetics, immunology, ABO and H']]
  },
  {
    id:'T5', day:'tm', cat:'Samples and testing', title:'Positive antibody screen before surgery',
    from:'Blood bank tech', time:'20:05',
    page:'BLOOD BANK 4-3600 POS ANTIBODY SCREEN PT FOR OR 7AM',
    steps:[
      { say:'Tech: "Patient for 7 AM hip surgery has a positive antibody screen. Units may take a while."',
        ask:'What do you do?',
        options:[
          {t:'Tell the surgical team there may be a delay, ask how urgent surgery is and how much blood they expect to need, and let the blood bank work up the antibody and find antigen-negative units.', g:'best',
           fb:'The team can plan around a known delay. Most antibodies can be identified and covered in hours.'},
          {t:'Tell the tech to issue crossmatch-compatible units without identifying the antibody.', g:'unsafe',
           fb:'Identification comes first unless it is an emergency; the attending decides on exceptions.'},
          {t:'Cancel the surgery.', g:'poor',
           fb:'Not your decision, and usually not necessary.'},
          {t:'Nothing; it is a blood bank problem.', g:'poor',
           fb:'The team needs to know.'}
        ]}
    ],
    teach:[
      'A positive antibody screen means identifying the antibody, then finding antigen-negative units. It takes time.',
      'Warn the team early.'
    ],
    escalate:'An emergency need for blood in a patient with an unidentified antibody.',
    doc:'Who was told about the delay.',
    local:'[LOCAL] Expected time for antibody workups.',
    deeper:[['Transfusion','Antibody identification']]
  },
  {
    id:'T6', day:'tm', cat:'Transfusion reactions', title:'Short of breath during a transfusion',
    from:'RN, MICU', time:'01:15',
    page:'MICU 4-8810 PT SOB DURING RBC',
    steps:[
      { say:'"Halfway through a unit, the patient is short of breath, oxygen saturation dropped from 96 to 88%."',
        ask:'First step?',
        options:[
          {t:'Stop the transfusion, keep the line open, support breathing (the team), and send the bag and a sample to the blood bank.', g:'best',
           fb:'Same first steps as every reaction.'},
          {t:'Give furosemide and continue.', g:'unsafe',
           fb:'Do not continue a unit during a reaction.'},
          {t:'Continue more slowly.', g:'unsafe',
           fb:'Stop first.'},
          {t:'Wait and repeat the saturation.', g:'unsafe',
           fb:'Act now.'}
        ]},
      { say:'"BP went up to 170/95 and she has a lot of fluid on board today."',
        ask:'Which reaction does this suggest?',
        options:[
          {t:'TACO (transfusion-associated circulatory overload): high blood pressure and fluid overload. TRALI more often brings low blood pressure and fever. Either way, call the attending.', g:'best',
           fb:'High blood pressure and positive fluid balance point to TACO. Both are serious and both get reported.'},
          {t:'Febrile reaction.', g:'poor',
           fb:'Breathing trouble is the main problem here.'},
          {t:'Allergic reaction.', g:'poor',
           fb:'There is no hives or wheezing here.'},
          {t:'TRALI, for sure.', g:'ok',
           fb:'TRALI is possible, but high blood pressure and fluid overload favor TACO.'}
        ]}
    ],
    teach:[
      'Breathing trouble during a transfusion: stop, support, report.',
      'TACO: high blood pressure, fluid overload. TRALI: low blood pressure, fever, within 6 hours.'
    ],
    escalate:'Always.',
    doc:'Vital signs, timeline, workup.',
    local:'[LOCAL] Reaction reporting form.',
    deeper:[['Transfusion','Transfusion reactions']]
  },

  /* ======================= DAY 3 — CHEMISTRY ======================= */
  {
    id:'C1', day:'chem', cat:'Critical values', title:'Critical potassium, hemolyzed',
    from:'Core lab tech', time:'22:30',
    page:'CORE LAB 4-3150 K 6.9 HEMOLYZED',
    steps:[
      { say:'Tech: "Potassium is 6.9 on a sample with a high hemolysis index. Earlier today it was 4.1."',
        ask:'What do you advise?',
        options:[
          {t:'Report it with a hemolysis comment, tell the team the result may be falsely high, and ask for a prompt redraw. The team should still assess the patient (an ECG if they are worried).', g:'best',
           fb:'Hemolysis releases potassium from red cells. But a real high potassium can kill, so the team must hear about it now.'},
          {t:'Cancel it without telling anyone.', g:'unsafe',
           fb:'The team needs to know, and the patient may truly have high potassium.'},
          {t:'Report it as a critical value with no comment.', g:'poor',
           fb:'The team may treat a false result.'},
          {t:'Subtract a correction factor.', g:'unsafe',
           fb:'There is no reliable correction for hemolysis.'}
        ]}
    ],
    teach:[
      'Hemolysis falsely raises potassium (also LDH, AST, phosphorus, magnesium).',
      'Question the result, but tell the team and get a redraw. Never sit on it.'
    ],
    escalate:'If the redraw is also high, or the team disagrees.',
    doc:'Result, hemolysis, who was told, redraw.',
    local:'[LOCAL] Hemolysis index cutoffs for potassium.',
    deeper:[['Clinical Chemistry','Analyte methods and interferences'],['Lab Management','Preanalysis']]
  },
  {
    id:'C2', day:'chem', cat:'Specimen problems', title:'Bizarre results from a line draw',
    from:'Core lab tech', time:'03:45',
    page:'CORE LAB 4-3150 GLUC 1850 OTHERS LOW ?CONTAMINATION',
    steps:[
      { say:'Tech: "Glucose 1,850. Sodium, potassium, calcium and protein are all much lower than this morning."',
        ask:'What is the likely cause?',
        options:[
          {t:'The sample was drawn above an IV running dextrose (D5W): very high glucose, everything else diluted.', g:'best',
           fb:'The pattern (one very high, everything else low) points to IV fluid.'},
          {t:'Diabetic ketoacidosis.', g:'poor',
           fb:'That would not dilute every other analyte.'},
          {t:'Analyzer error.', g:'ok',
           fb:'Possible, but the pattern fits IV fluid much better.'},
          {t:'Lab mix-up with a sugar standard.', g:'poor',
           fb:'Unlikely.'}
        ]},
      { say:'',
        ask:'What do you do?',
        options:[
          {t:'Call the nurse: ask how and where it was drawn, ask for a redraw from the other arm or below the IV, and make sure the result is not reported as real.', g:'best',
           fb:'Do not let a contaminated result be treated.'},
          {t:'Report it as a critical.', g:'unsafe',
           fb:'Insulin for a false glucose of 1,850 could be dangerous.'},
          {t:'Cancel it silently.', g:'poor',
           fb:'Tell the team why.'},
          {t:'Ask for insulin.', g:'unsafe',
           fb:'Not your role, and the result is false.'}
        ]}
    ],
    teach:[
      'IV contamination: whatever is in the bag goes up, everything else goes down (dilution).',
      'Saline: sodium and chloride go up, others go down. Dextrose: glucose goes up.'
    ],
    escalate:'If the team disputes it.',
    doc:'Suspected contamination, redraw requested.',
    local:'[LOCAL] Lab policy on suspected contamination.',
    deeper:[['Lab Management','Preanalysis']]
  },
  {
    id:'C3', day:'chem', cat:'Critical values', title:'Low glucose on an old sample',
    from:'Outpatient lab', time:'18:05',
    page:'OUTPT LAB 4-3300 GLUC 38 SPEC SAT 6 HRS',
    steps:[
      { say:'Tech: "Outpatient glucose 38. The tube sat unspun for 6 hours. The patient is not diabetic."',
        ask:'What do you think?',
        options:[
          {t:'Likely falsely low: red cells keep using glucose in an unspun tube (roughly 5–7% per hour at room temperature). Still notify the ordering provider per critical-value policy, with a comment, and recommend a repeat.', g:'best',
           fb:'Probably artifact, but a critical value is still called. Let the provider decide.'},
          {t:'Ignore it, it is an artifact.', g:'unsafe',
           fb:'Critical values must be called, and you cannot be certain it is artifact.'},
          {t:'Send an ambulance.', g:'poor',
           fb:'The provider decides how to reach the patient.'},
          {t:'Report it with no comment.', g:'ok',
           fb:'Add the comment about the delay.'}
        ]}
    ],
    teach:[
      'A delayed, unspun sample: glucose falls, potassium rises.',
      'Critical values are called even when you suspect artifact, with your interpretation.'
    ],
    escalate:'If the provider cannot be reached.',
    doc:'Critical value, who it was given to, read-back.',
    local:'[LOCAL] Critical value list and outpatient after-hours notification.',
    deeper:[['Lab Management','Preanalysis'],['Clinical Chemistry','Carbohydrates and diabetes']]
  },
  {
    id:'C4', day:'chem', cat:'Specimen problems', title:'Add-on request',
    from:'RN, 4 South', time:'20:20',
    page:'4S 4-4412 CAN YOU ADD ON AMMONIA TO AM LABS',
    steps:[
      { say:'"The team wants an ammonia added to this morning\'s chemistry sample."',
        ask:'What do you say?',
        options:[
          {t:'No: ammonia needs a fresh sample on ice, run within about 30 minutes. Some other tests can be added on; check stability for each one.', g:'best',
           fb:'Ammonia keeps rising in a sitting tube.'},
          {t:'Yes, add it.', g:'unsafe',
           fb:'The result would be falsely high.'},
          {t:'Add-ons are never allowed.', g:'poor',
           fb:'Many add-ons are fine (if the analyte is stable and the tube is right).'},
          {t:'Ask the patient.', g:'poor',
           fb:'Not relevant.'}
        ]}
    ],
    teach:[
      'Add-ons depend on how stable the analyte is and the tube type.',
      'Not suitable as add-ons: ammonia, lactate, blood gases.'
    ],
    escalate:'Rarely needed; call if the team insists on an add-on the lab cannot validly run.',
    doc:'The test requested and the advice given (new collection on ice).',
    local:'[LOCAL] Add-on stability table and how long samples are kept.',
    deeper:[['Lab Management','Preanalysis'],['Clinical Chemistry','Liver function']]
  },
  {
    id:'C5', day:'chem', cat:'Critical values', title:'Cannot reach the team with a critical value',
    from:'Core lab tech', time:'02:10',
    page:'CORE LAB 4-3150 CRIT NA 117 CANNOT REACH PROVIDER 30 MIN',
    steps:[
      { say:'Tech: "Sodium 117. We have tried the ordering provider and the floor for 30 minutes and nobody answers."',
        ask:'What do you do?',
        options:[
          {t:'Follow the escalation chain: charge nurse, covering physician or house supervisor, rapid response if needed. Make sure someone responsible gets it with a read-back.', g:'best',
           fb:'A critical value must reach someone who can act on it.'},
          {t:'Leave it in the chart.', g:'unsafe',
           fb:'Critical values must be communicated directly.'},
          {t:'Try again in the morning.', g:'unsafe',
           fb:'That could be hours.'},
          {t:'Call the patient.', g:'poor',
           fb:'They are an inpatient. Use the chain.'}
        ]}
    ],
    teach:[
      'A critical value is not delivered until a responsible person reads it back.',
      'Know the escalation chain.'
    ],
    escalate:'If the escalation chain fails, or the patient is unstable.',
    doc:'Who received it, time, read-back.',
    local:'[LOCAL] Critical value escalation chain.',
    deeper:[['Lab Management','Reporting and LIS']]
  },
  {
    id:'C6', day:'chem', cat:'Interpreting results', title:'Early acetaminophen level',
    from:'ED physician', time:'00:40',
    page:'ED MD 4-2200 APAP LEVEL QUESTION',
    steps:[
      { say:'"Overdose 1 hour ago, acetaminophen level is 80. Can I use the nomogram?"',
        ask:'What do you say?',
        options:[
          {t:'Not yet: the nomogram applies to a single acute ingestion with a level drawn at 4 hours or later. Repeat at 4 hours; the team and poison control guide treatment.', g:'best',
           fb:'Early levels are not interpretable on the nomogram.'},
          {t:'Yes, plot it.', g:'unsafe',
           fb:'The nomogram starts at 4 hours.'},
          {t:'The level is meaningless; do nothing.', g:'unsafe',
           fb:'Repeat it at 4 hours.'},
          {t:'Use 80 to start N-acetylcysteine.', g:'poor',
           fb:'Treatment is the team\'s decision.'}
        ]}
    ],
    teach:[
      'Acetaminophen nomogram: single acute ingestion, level at 4 hours or later.',
      'Not usable for staggered ingestions or an unknown time.'
    ],
    escalate:'Rarely needed for the level itself; the team and poison control manage treatment.',
    doc:'Time of ingestion as reported, the advice to repeat at 4 hours.',
    local:'[LOCAL] Poison control number and the units your lab reports acetaminophen in (µg/mL vs µmol/L).',
    deeper:[['Clinical Chemistry','Toxicology and TDM']]
  },

  /* ======================= DAY 4 — MICROBIOLOGY ======================= */
  {
    id:'M1', day:'micro', cat:'Critical results', title:'Positive blood culture',
    from:'Micro tech', time:'23:30',
    page:'MICRO 4-3700 BCX GPC CLUSTERS',
    steps:[
      { say:'Tech: "Gram-positive cocci in clusters in one aerobic bottle. The team has been called. Now the resident is asking if it is a contaminant."',
        ask:'What do you say?',
        options:[
          {t:'It is too early to tell. Clusters suggest Staphylococcus; S. aureus is never a contaminant, while coagulase-negative staph in only one of several sets often is. Identification will follow (rapid testing if available).', g:'best',
           fb:'Do not label it a contaminant before it has been identified.'},
          {t:'Yes, it is a contaminant.', g:'unsafe',
           fb:'It may be S. aureus.'},
          {t:'Start vancomycin.', g:'poor',
           fb:'Antibiotic choice belongs to the team.'},
          {t:'Repeat the Gram stain.', g:'poor',
           fb:'It does not answer the question.'}
        ]}
    ],
    teach:[
      'Clusters: staph. Chains: strep or enterococcus.',
      'S. aureus in blood is always significant.'
    ],
    escalate:'Rarely needed; the micro lab and team handle routine positives.',
    doc:'Organism morphology, bottles positive, who was told.',
    local:'[LOCAL] Which rapid identification panels run overnight, and who calls positives (lab or resident).',
    deeper:[['Microbiology','Blood culture workflow'],['Microbiology','Gram-positive cocci and bacilli']]
  },
  {
    id:'M2', day:'micro', cat:'Critical results', title:'CSF Gram stain',
    from:'Micro tech', time:'04:15',
    page:'MICRO 4-3700 CSF GNDC',
    steps:[
      { say:'Tech: "Gram-negative diplococci in a CSF sample."',
        ask:'What do you do?',
        options:[
          {t:'Treat it as a critical result: make sure the team knows now (suggests Neisseria meningitidis), droplet precautions and infection control; lab staff handle the culture in a biosafety cabinet.', g:'best',
           fb:'This is an emergency for the patient, contacts and lab staff.'},
          {t:'Wait for the culture.', g:'unsafe',
           fb:'Treatment should not wait.'},
          {t:'It is probably a contaminant.', g:'unsafe',
           fb:'Gram-negative diplococci in CSF are not a contaminant.'},
          {t:'Report it in the morning.', g:'unsafe',
           fb:'Report it now.'}
        ]}
    ],
    teach:[
      'Gram-negative diplococci in CSF: N. meningitidis until proven otherwise.',
      'It is also a lab safety risk.'
    ],
    escalate:'Call the micro director.',
    doc:'Critical result, who received it, read-back, infection prevention notified.',
    local:'[LOCAL] Infection prevention on-call number and the lab exposure procedure.',
    deeper:[['Microbiology','Gram stain and critical results']]
  },
  {
    id:'M3', day:'micro', cat:'Specimen rejection', title:'C. diff on formed stool',
    from:'RN, 6 West', time:'19:00',
    page:'6W 4-6610 WHY WAS CDIFF REJECTED',
    steps:[
      { say:'"The lab rejected our C. diff sample."',
        ask:'Explain:',
        options:[
          {t:'Only unformed stool (stool that takes the shape of the container) is tested; formed stool picks up colonization, not disease.', g:'best',
           fb:'Testing formed stool leads to overdiagnosis.'},
          {t:'The lab made a mistake.', g:'poor',
           fb:'It is policy.'},
          {t:'Send it again.', g:'poor',
           fb:'Send it only if the stool is unformed.'},
          {t:'Test it anyway.', g:'unsafe',
           fb:'Overdiagnosis harms patients.'}
        ]}
    ],
    teach:[
      'Test only unformed stool for C. diff.',
      'No test of cure.'
    ],
    escalate:'Not usually needed.',
    doc:'Reason for rejection and the advice given.',
    local:'[LOCAL] C. diff testing algorithm (PCR, toxin, or both) and stool acceptance rules.',
    deeper:[['Microbiology','Specimen acceptability']]
  },
  {
    id:'M4', day:'micro', cat:'Collection and testing', title:'Blood culture collection',
    from:'Intern', time:'21:10',
    page:'INTERN 4-5590 HOW MANY BLOOD CX',
    steps:[
      { say:'"How many blood cultures should I draw?"',
        ask:'Answer:',
        options:[
          {t:'Two sets (each an aerobic and an anaerobic bottle) from separate venipunctures, 8–10 mL per bottle for adults, ideally before antibiotics.', g:'best',
           fb:'Volume matters most.'},
          {t:'One bottle.', g:'poor',
           fb:'Not enough.'},
          {t:'Ten sets.', g:'poor',
           fb:'Too many.'},
          {t:'Draw from the line only.', g:'ok',
           fb:'Line draws contaminate more often; add a peripheral set.'}
        ]}
    ],
    teach:[
      'Two sets, adequate volume.'
    ],
    escalate:'Not needed.',
    doc:'Advice given.',
    local:'[LOCAL] Blood culture collection policy and bottle fill volumes.',
    deeper:[['Microbiology','Blood culture workflow']]
  },
  {
    id:'M5', day:'micro', cat:'Lab safety', title:'Possible lab exposure',
    from:'Micro tech', time:'02:30',
    page:'MICRO 4-3700 ?BRUCELLA OPENED ON BENCH',
    steps:[
      { say:'Tech: "Slow-growing tiny gram-negative coccobacilli from a blood culture. I opened the plate on the open bench, and it might be Brucella."',
        ask:'What do you do?',
        options:[
          {t:'Stop work on the plate, move it to a biosafety cabinet, call the micro director now, and start the exposure process through occupational health (preventive treatment may be offered). The isolate is referred to the public health lab.', g:'best',
           fb:'Brucella is one of the most common lab-acquired infections, and sentinel labs refer it out.'},
          {t:'Keep working it up on the bench.', g:'unsafe',
           fb:'That puts more staff at risk.'},
          {t:'Throw away the plate.', g:'unsafe',
           fb:'It is needed for referral.'},
          {t:'Wait until morning.', g:'unsafe',
           fb:'Report it now.'}
        ]}
    ],
    teach:[
      'Suspect a select agent: biosafety cabinet, no further manipulation, call the director.'
    ],
    escalate:'Always: call the micro director.',
    doc:'Who was exposed, when, what was done, who was notified.',
    local:'[LOCAL] Lab exposure procedure, occupational health after hours, public health lab referral.',
    deeper:[['Microbiology','Laboratory safety and the sentinel role']]
  },
  {
    id:'M6', day:'micro', cat:'Specimen rejection', title:'Unrefrigerated urine',
    from:'RN, ED', time:'22:00',
    page:'ED RN 4-2210 URINE CX REJECTED',
    steps:[
      { say:'"The urine culture sat at room temperature for 6 hours and was rejected."',
        ask:'Explain:',
        options:[
          {t:'Bacteria multiply at room temperature and give falsely high counts. Send a new sample, refrigerated or in a preservative tube, within the time limit.', g:'best',
           fb:'Accurate counts need a fresh or preserved sample.'},
          {t:'Test it anyway.', g:'poor',
           fb:'The count would be misleading.'},
          {t:'Add antibiotics.', g:'poor',
           fb:'That is not the issue.'},
          {t:'It does not matter.', g:'poor',
           fb:'Transport time changes the colony count, so it changes the result.'}
        ]}
    ],
    teach:[
      'Urine: within 2 hours at room temperature, otherwise refrigerated or preserved.'
    ],
    escalate:'Not needed.',
    doc:'Reason for rejection and the advice given.',
    local:'[LOCAL] Urine transport time limits and preservative tubes.',
    deeper:[['Microbiology','Specimen acceptability']]
  },

  /* ======================= DAY 5 — COAGULATION ======================= */
  {
    id:'K1', day:'coag', cat:'Specimen problems', title:'Critical PTT from a heparin line',
    from:'Coag tech', time:'01:20',
    page:'COAG 4-3400 PTT >150',
    steps:[
      { say:'Tech: "PTT over 150 seconds. The patient is on a heparin drip."',
        ask:'What do you ask?',
        options:[
          {t:'Where the sample was drawn: if from the heparin line or the same arm, ask for a redraw from the other arm.', g:'best',
           fb:'Contamination from the heparin line is common.'},
          {t:'Stop the heparin.', g:'poor',
           fb:'That is the team\'s call.'},
          {t:'Report it with no question.', g:'ok',
           fb:'Ask about the draw too.'},
          {t:'Cancel it.', g:'poor',
           fb:'Ask for a redraw instead.'}
        ]}
    ],
    teach:[
      'Heparin contamination falsely prolongs the PTT.'
    ],
    escalate:'Not usually needed.',
    doc:'Result, how the sample was drawn, redraw requested.',
    local:'[LOCAL] Line-draw policy (discard volume, flushing).',
    deeper:[['Coagulation','Screening tests and preanalytics']]
  },
  {
    id:'K2', day:'coag', cat:'Specimen problems', title:'Underfilled blue top',
    from:'RN, 3 East', time:'19:30',
    page:'3E 4-3301 WHY COAG REJECTED',
    steps:[
      { say:'"The coag tube was underfilled. Can you run it anyway?"',
        ask:'Answer:',
        options:[
          {t:'No. The blood-to-citrate ratio must be 9:1; too much citrate falsely prolongs the PT and PTT. Recollect.', g:'best',
           fb:'Fill the tube to the line.'},
          {t:'Yes.', g:'unsafe',
           fb:'The results would be falsely prolonged.'},
          {t:'Only the PT.', g:'poor',
           fb:'Both are affected.'},
          {t:'Add more blood later.', g:'poor',
           fb:'That does not work.'}
        ]}
    ],
    teach:[
      'Fill citrate tubes to the line.',
      'Very high hematocrit (above 55%) needs the citrate adjusted.'
    ],
    escalate:'Not needed.',
    doc:'Reason for rejection and the advice given.',
    local:'[LOCAL] Minimum fill for citrate tubes and the high-hematocrit adjustment procedure.',
    deeper:[['Coagulation','Screening tests and preanalytics']]
  },
  {
    id:'K3', day:'coag', cat:'Critical values', title:'INR 6.5 on warfarin',
    from:'Coag tech', time:'03:30',
    page:'COAG 4-3400 CRIT INR 6.5',
    steps:[
      { say:'Tech: "INR 6.5 on a patient taking warfarin. The team has been called and is asking you how to reverse it."',
        ask:'What do you say?',
        options:[
          {t:'Confirm the sample is valid. Reversal is the team\'s decision: point them to the institutional anticoagulation reversal guideline and pharmacy; for major bleeding that is usually IV vitamin K plus 4-factor PCC. Offer to involve the attending.', g:'best',
           fb:'Support the team; do not take over management.'},
          {t:'Order the PCC yourself.', g:'unsafe',
           fb:'You are not the treating physician.'},
          {t:'Nothing.', g:'poor',
           fb:'Help them find the guideline.'},
          {t:'Give plasma to everyone.', g:'poor',
           fb:'Plasma is not the first choice.'}
        ]}
    ],
    teach:[
      'Confirm the sample, then point the team to the reversal guideline.'
    ],
    escalate:'If the patient is bleeding, or the team wants help choosing a reversal agent.',
    doc:'Critical value, sample checked, advice given.',
    local:'[LOCAL] Anticoagulant reversal guideline and how to reach pharmacy at night.',
    deeper:[['Coagulation','Anticoagulant monitoring']]
  },
  {
    id:'K4', day:'coag', cat:'Workup questions', title:'Prolonged PTT, what next?',
    from:'Intern', time:'20:45',
    page:'INTERN 4-5590 ISOLATED PTT PROLONGED',
    steps:[
      { say:'"Isolated prolonged PTT before a procedure. The patient is not on heparin."',
        ask:'Next step?',
        options:[
          {t:'Repeat it (rule out heparin contamination), then do a mixing study. If it corrects: factor deficiency. If it does not: an inhibitor (most often lupus anticoagulant).', g:'best',
           fb:'This is the basic workup.'},
          {t:'Give plasma.', g:'poor',
           fb:'Find the cause first.'},
          {t:'Cancel the procedure.', g:'poor',
           fb:'That is the team\'s decision.'},
          {t:'Ignore it.', g:'poor',
           fb:'Work it up.'}
        ]}
    ],
    teach:[
      'Mixing study: corrects means factor deficiency; does not correct means inhibitor.'
    ],
    escalate:'If a factor inhibitor is suspected.',
    doc:'Advice given.',
    local:'[LOCAL] Whether mixing studies and lupus anticoagulant testing run after hours.',
    deeper:[['Coagulation','Mixing studies and factor assays']]
  },
  {
    id:'K5', day:'coag', cat:'Critical values', title:'Critical low fibrinogen',
    from:'Coag tech', time:'05:00',
    page:'COAG 4-3400 FIB 70 PT PTT PROLONGED PLT LOW',
    steps:[
      { say:'Tech: "Fibrinogen 70, PT and PTT prolonged, platelets 40, septic patient."',
        ask:'What does it suggest and what do you do?',
        options:[
          {t:'A DIC pattern. Make sure the team has the critical value, suggest a D-dimer and a smear for schistocytes; treatment (e.g., cryoprecipitate if bleeding) is the team\'s decision.', g:'best',
           fb:'Recognize the pattern and communicate it.'},
          {t:'Lab error.', g:'poor',
           fb:'Unlikely with this pattern.'},
          {t:'Start heparin.', g:'unsafe',
           fb:'Not your role.'},
          {t:'Do nothing.', g:'unsafe',
           fb:'It is a critical value.'}
        ]}
    ],
    teach:[
      'DIC: low fibrinogen, low platelets, prolonged PT and PTT, high D-dimer.'
    ],
    escalate:'If the patient is bleeding.',
    doc:'Critical value, who received it, read-back, tests suggested.',
    local:'[LOCAL] Critical value list for fibrinogen and platelets.',
    deeper:[['Coagulation','DIC and microangiopathy']]
  },

  /* ======================= DAYS 6–7 — HEMATOLOGY AND MOLECULAR ======================= */
  {
    id:'H1', day:'heme', cat:'Analyzer artifacts', title:'Low platelets with clumps',
    from:'Heme tech', time:'21:50',
    page:'HEME 4-3500 PLT 22 CLUMPS',
    steps:[
      { say:'Tech: "Platelets 22 with clumps on the smear. Yesterday they were 240."',
        ask:'What do you advise?',
        options:[
          {t:'Likely EDTA-induced clumping (pseudothrombocytopenia). Report it with a comment and recollect in a citrate (blue top) tube.', g:'best',
           fb:'A falsely low count can lead to unnecessary platelet transfusion.'},
          {t:'Transfuse platelets.', g:'unsafe',
           fb:'The count is probably false.'},
          {t:'Report 22 with no comment.', g:'unsafe',
           fb:'Add the clumping comment.'},
          {t:'Cancel it.', g:'poor',
           fb:'Communicate and recollect instead.'}
        ]}
    ],
    teach:[
      'Platelet clumps: EDTA artifact. Recollect in citrate.'
    ],
    escalate:'Not usually needed.',
    doc:'Comment added and recollection requested.',
    local:'[LOCAL] Pseudothrombocytopenia comment and recollection procedure.',
    deeper:[['Hematology','CBC and analyzer flags']]
  },
  {
    id:'H2', day:'heme', cat:'Urgent findings', title:'New blasts',
    from:'Heme tech', time:'00:30',
    page:'HEME 4-3500 NEW PT WBC 85 MANY BLASTS',
    steps:[
      { say:'Tech: "New patient, WBC 85, many blasts. Some cells have Auer rods and lots of granules."',
        ask:'What do you do?',
        options:[
          {t:'Treat it as urgent. Possible acute leukemia, and possible APL given the granules and Auer rods. APL is an emergency because of DIC risk: tell the team now, suggest a coag panel with fibrinogen, and let the hemepath attending know.', g:'best',
           fb:'Recognizing possible APL saves lives.'},
          {t:'Wait for flow cytometry in the morning.', g:'unsafe',
           fb:'The bleeding risk is right now.'},
          {t:'It is just a high white count.', g:'unsafe',
           fb:'Blasts are an emergency.'},
          {t:'Order a bone marrow tonight.', g:'poor',
           fb:'Not your decision tonight.'}
        ]}
    ],
    teach:[
      'Possible APL: an emergency because of DIC.'
    ],
    escalate:'Always: call the hemepath attending.',
    doc:'Findings, who was told, tests suggested, attending notified.',
    local:'[LOCAL] New acute leukemia process (who reviews the smear overnight, flow cytometry availability).',
    deeper:[['Hematopathology','Acute leukemia and APL']]
  },
  {
    id:'H3', day:'heme', cat:'Urgent findings', title:'Schistocytes and low platelets',
    from:'Heme tech', time:'02:00',
    page:'HEME 4-3500 SCHISTOCYTES PLT 18',
    steps:[
      { say:'Tech: "Platelets 18, hemoglobin 7, many schistocytes on the smear."',
        ask:'What do you do?',
        options:[
          {t:'Consider TTP, which is a medical emergency. Tell the team, suggest sending ADAMTS13 before any plasma is given, and call the transfusion medicine or apheresis attending about urgent plasma exchange.', g:'best',
           fb:'Untreated TTP has very high mortality.'},
          {t:'Transfuse platelets.', g:'unsafe',
           fb:'Platelet transfusion is generally avoided in TTP.'},
          {t:'Wait.', g:'unsafe',
           fb:'This is an emergency.'},
          {t:'Order iron studies.', g:'poor',
           fb:'Not relevant.'}
        ]}
    ],
    teach:[
      'Schistocytes plus low platelets: think TTP.'
    ],
    escalate:'Always.',
    doc:'Findings, who was told, ADAMTS13 sent, attending notified.',
    local:'[LOCAL] Apheresis on-call number and the ADAMTS13 send-out process.',
    deeper:[['Coagulation','DIC and microangiopathy'],['Apheresis','Therapeutic apheresis']]
  },
  {
    id:'H4', day:'heme', cat:'Analyzer artifacts', title:'Impossible MCHC',
    from:'Heme tech', time:'06:00',
    page:'HEME 4-3500 MCHC 42',
    steps:[
      { say:'Tech: "MCHC 42, low RBC count, high MCV."',
        ask:'What do you advise?',
        options:[
          {t:'Likely a cold agglutinin: warm the sample to 37 °C and rerun it.', g:'best',
           fb:'Clumped red cells give falsely abnormal indices.'},
          {t:'Report it as is.', g:'poor',
           fb:'The indices are false.'},
          {t:'Cancel it.', g:'poor',
           fb:'Warm and rerun instead.'},
          {t:'Transfuse.', g:'unsafe',
           fb:'Not indicated.'}
        ]}
    ],
    teach:[
      'MCHC above 37 points to an artifact: cold agglutinin or lipemia.'
    ],
    escalate:'Not needed.',
    doc:'Comment on the report and the rerun.',
    local:'[LOCAL] Warming and rerun procedure.',
    deeper:[['Hematology','CBC and analyzer flags']]
  },
  {
    id:'H5', day:'heme', cat:'Specimens and body fluids', title:'Wrong tube for PCR',
    from:'Molecular lab', time:'17:30',
    page:'MOLECULAR 4-3800 BCR-ABL IN HEPARIN TUBE',
    steps:[
      { say:'Tech: "BCR::ABL1 PCR was collected in a heparin tube."',
        ask:'What do you say?',
        options:[
          {t:'Heparin can inhibit PCR. Ask for a recollection in EDTA (lavender top).', g:'best',
           fb:'PCR needs EDTA.'},
          {t:'Run it anyway.', g:'unsafe',
           fb:'The test could fail or give a false negative.'},
          {t:'Freeze it.', g:'poor',
           fb:'That does not fix the problem.'},
          {t:'Cancel the order.', g:'poor',
           fb:'The test is still needed; get the right tube instead.'}
        ]}
    ],
    teach:[
      'PCR: EDTA. Cytogenetics: sodium heparin.'
    ],
    escalate:'Not needed.',
    doc:'Advice given; recollection requested.',
    local:'[LOCAL] Molecular test directory (tube for each test).',
    deeper:[['Molecular and Oncology','Molecular laboratory: validation and quality']]
  },
  {
    id:'H6', day:'heme', cat:'Specimens and body fluids', title:'Overnight leukemia samples',
    from:'Heme-onc fellow', time:'02:40',
    page:'HEME ONC 4-6000 BM FOR CYTO AND FLOW',
    steps:[
      { say:'"We drew a bone marrow tonight for flow cytometry and cytogenetics. How do we store it until morning?"',
        ask:'What do you advise?',
        options:[
          {t:'Keep both at room temperature. Cytogenetics in sodium heparin, flow in EDTA or heparin. Do not freeze, do not fix, no formalin.', g:'best',
           fb:'Both tests need living cells.'},
          {t:'Freeze both.', g:'unsafe',
           fb:'Freezing kills the cells.'},
          {t:'Put them in formalin.', g:'unsafe',
           fb:'Formalin fixes the cells; they can no longer grow or be stained live.'},
          {t:'Refrigerate them.', g:'ok',
           fb:'Room temperature is preferred.'}
        ]}
    ],
    teach:[
      'Live cells: room temperature, no fixation.'
    ],
    escalate:'Not needed.',
    doc:'Advice given.',
    local:'[LOCAL] Overnight specimen handling for flow cytometry and cytogenetics.',
    deeper:[['Molecular and Oncology','Cytogenetics']]
  },

  /* ======================= ADDED PAGES (set 2) ======================= */
  {
    id:'B5', day:'basics', cat:'Call skills', title:'A family member asks for results',
    from:'Outside line', time:'22:15',
    page:'OPERATOR: CALLER ASKING FOR PATHOLOGY RESULT PLS CALL 4-0000',
    steps:[
      { say:'"Hi, I\'m the patient\'s daughter. Mom had a lymph node biopsy on Monday. Can you tell me if it\'s cancer?"',
        ask:'What do you say?',
        options:[
          {t:'Kindly explain you cannot give results by phone to someone you cannot verify, and that her mother\'s doctor will go over the result with her mother; offer to let the care team know she called.', g:'best',
           fb:'Patient privacy applies even to family. Results go to the patient and the care team, who can discuss them properly.'},
          {t:'Read her the diagnosis, since she knows the patient\'s name and date of birth.', g:'unsafe',
           fb:'Knowing identifiers does not make someone authorized. A diagnosis like cancer should come from the treating physician.'},
          {t:'Hang up.', g:'poor',
           fb:'Be courteous. She is worried; point her to the right person.'},
          {t:'Tell her the result is "probably fine".', g:'unsafe',
           fb:'Never hint at a result, good or bad.'}
        ]}
    ],
    teach:[
      'Do not give results to callers you cannot verify, including family.',
      'Diagnoses are discussed by the treating physician, not over the phone by the on-call pathology resident.'
    ],
    escalate:'If the caller says they are a clinician but you cannot verify them.',
    doc:'Who called, what was asked, that no result was given, who was told.',
    local:'[LOCAL] Privacy policy on releasing results by phone.',
    deeper:[['Lab Management','Management and regulation']]
  },
  {
    id:'B6', day:'basics', cat:'Call skills', title:'Two pages at once',
    from:'Two pages', time:'02:02',
    page:'1) BLOOD BANK 4-3600 MTP ACTIVATED ED  2) 5W 4-5520 WHAT TUBE FOR VIT D',
    steps:[
      { say:'Both pages arrived within a minute of each other.',
        ask:'Which do you call first?',
        options:[
          {t:'The blood bank about the massive transfusion; the vitamin D tube question can wait a few minutes.', g:'best',
           fb:'Triage pages like patients: anything that could change the next hour for a sick patient goes first.'},
          {t:'The one that came in first.', g:'poor',
           fb:'Order of arrival is not order of urgency.'},
          {t:'The easy one, to clear it quickly.', g:'poor',
           fb:'A minute on an easy call is a minute away from an MTP.'},
          {t:'Neither; wait for them to page again.', g:'unsafe',
           fb:'Every page gets a call back.'}
        ]}
    ],
    teach:[
      'Triage: bleeding, transfusion reactions, critical values and new emergencies first; how-to questions after.',
      'Return the second call promptly once the urgent one is handled.'
    ],
    escalate:'If two urgent calls compete, call your attending for help.',
    doc:'Both calls, with times.',
    local:'[LOCAL] Whether the blood bank expects the resident to be notified of every MTP.',
    deeper:[['Transfusion','Massive transfusion and emergency release']]
  },
  {
    id:'B7', day:'basics', cat:'Lab operations and safety', title:'Leaking specimen in the tube system',
    from:'Specimen receiving', time:'04:40',
    page:'SPEC RECEIVING 4-3100 BLOOD LEAKED IN PNEUMATIC TUBE',
    steps:[
      { say:'Tech: "A tube came down cracked and blood leaked inside the carrier and the tube station."',
        ask:'What do you advise?',
        options:[
          {t:'Follow the spill procedure (gloves and other PPE, disinfect the carrier and station, take the station out of service if needed), notify facilities per policy, and ask the floor to recollect the sample.', g:'best',
           fb:'Treat all blood as potentially infectious. The specimen itself is no longer reliable.'},
          {t:'Wipe off the tube and run the sample.', g:'unsafe',
           fb:'The sample may be contaminated or short, and the spill is a safety hazard.'},
          {t:'Leave it for the day shift.', g:'unsafe',
           fb:'Other carriers will travel through a contaminated system.'},
          {t:'Shut down the whole hospital tube system yourself.', g:'poor',
           fb:'Usually just the affected station is closed, per the facilities process.'}
        ]}
    ],
    teach:[
      'Blood spills: PPE, disinfect, report.',
      'A leaked specimen is recollected.'
    ],
    escalate:'Large spills or staff exposure (occupational health).',
    doc:'Spill, actions, recollection requested.',
    local:'[LOCAL] Pneumatic tube spill procedure and facilities number.',
    deeper:[['Lab Management','Safety and emergency preparedness']]
  },
  {
    id:'T7', day:'tm', cat:'Giving blood', title:'What can run with blood?',
    from:'RN, 8 North', time:'20:50',
    page:'8N 4-8820 CAN I RUN RBC WITH D5W',
    steps:[
      { say:'"The only line has D5W running. Can I hang the red cells on the same line?"',
        ask:'What do you say?',
        options:[
          {t:'No. Only normal saline (0.9%) goes with blood. Flush with saline or use another line.', g:'best',
           fb:'Dextrose solutions can cause red cells to clump and hemolyze; lactated Ringer\'s has calcium, which can clot citrated blood.'},
          {t:'Yes, any IV fluid is fine.', g:'unsafe',
           fb:'Only normal saline is compatible.'},
          {t:'Use lactated Ringer\'s instead.', g:'unsafe',
           fb:'The calcium in lactated Ringer\'s can overcome the citrate and clot the unit.'},
          {t:'Add the medication drip too.', g:'unsafe',
           fb:'Never add medications to blood or run them in the same line.'}
        ]}
    ],
    teach:[
      'Only 0.9% saline with blood components.',
      'No medications in the blood line.'
    ],
    escalate:'Rarely needed.',
    doc:'Advice given.',
    local:'[LOCAL] Blood administration policy.',
    deeper:[['Transfusion','Product selection and modification']]
  },
  {
    id:'T8', day:'tm', cat:'Giving blood', title:'A unit sat out too long',
    from:'RN, 4 East', time:'23:30',
    page:'4E 4-4402 RBC UNIT AT BEDSIDE 5 HRS NOT STARTED',
    steps:[
      { say:'"The unit was picked up five hours ago but we got busy and never hung it. Can I start it now?"',
        ask:'What do you advise?',
        options:[
          {t:'Do not transfuse it. Return it to the blood bank, which will decide whether it must be discarded, and request a new unit if still needed.', g:'best',
           fb:'Red cells should be completed within 4 hours of leaving controlled storage; warm blood is a bacterial growth risk.'},
          {t:'Start it, but run it fast.', g:'unsafe',
           fb:'The time limit is about bacterial growth and product quality, not speed.'},
          {t:'Put it in the floor refrigerator and use it tomorrow.', g:'unsafe',
           fb:'Only blood bank-monitored refrigerators may store blood.'},
          {t:'Throw it away on the floor.', g:'poor',
           fb:'Return it so the blood bank can document and decide.'}
        ]}
    ],
    teach:[
      'Red cells: complete within 4 hours of issue.',
      'Unused units go back to the blood bank promptly; never store blood in a floor fridge.'
    ],
    escalate:'Not usually needed.',
    doc:'Unit number, returned, replacement requested.',
    local:'[LOCAL] Return time limits for issued units.',
    deeper:[['Transfusion','Donors, components and regulation']]
  },
  {
    id:'T9', day:'tm', cat:'Giving blood', title:'Directed donation tonight',
    from:'Surgery resident', time:'19:15',
    page:'SURG RES 4-6100 FAMILY WANTS TO DONATE BLOOD FOR PT TONIGHT',
    steps:[
      { say:'"The patient\'s brother wants to give blood for her surgery tomorrow morning. Can he come in tonight?"',
        ask:'What do you say?',
        options:[
          {t:'Directed donations need collection, full infectious disease testing and processing, which takes days, so it will not be ready for tomorrow. The blood supply is tested the same way and is as safe. Refer the family to the donor center for future planning.', g:'best',
           fb:'Directed donations are not safer than volunteer blood and cannot be rushed.'},
          {t:'Yes, collect it tonight and give it in the morning.', g:'unsafe',
           fb:'Untested blood cannot be transfused.'},
          {t:'Family blood is always safer.', g:'poor',
           fb:'It is not; blood from relatives also needs irradiation to prevent graft-versus-host disease.'},
          {t:'Tell them it is illegal.', g:'poor',
           fb:'It is allowed, just not quick.'}
        ]}
    ],
    teach:[
      'Directed donations take days and are not safer.',
      'Blood from blood relatives must be irradiated (risk of transfusion-associated graft-versus-host disease).'
    ],
    escalate:'Not needed.',
    doc:'Advice given.',
    local:'[LOCAL] Donor center contact and directed donation policy.',
    deeper:[['Transfusion','Donors, components and regulation']]
  },
  {
    id:'C7', day:'chem', cat:'Specimen problems', title:'Milky sample',
    from:'Core lab tech', time:'21:20',
    page:'CORE LAB 4-3150 GROSSLY LIPEMIC SAMPLE NA 126',
    steps:[
      { say:'Tech: "The sample is milky white. Sodium came out 126 on the main analyzer. Yesterday it was 139."',
        ask:'What is the concern?',
        options:[
          {t:'Pseudohyponatremia: lipids take up plasma volume and falsely lower sodium on indirect ISE methods. Measure it by direct ISE (e.g., blood gas analyzer) and comment on the lipemia.', g:'best',
           fb:'Direct ISE is not affected by lipid volume; indirect (diluted) methods are.'},
          {t:'Report 126 and call it a critical.', g:'poor',
           fb:'Likely falsely low; check it by direct ISE first.'},
          {t:'Lipemia raises sodium.', g:'poor',
           fb:'On indirect ISE it lowers sodium.'},
          {t:'Ask the patient to drink water.', g:'poor',
           fb:'Not relevant.'}
        ]}
    ],
    teach:[
      'Very high lipids or protein can falsely lower sodium on indirect ISE (pseudohyponatremia).',
      'Direct ISE (blood gas analyzer) gives the true value.'
    ],
    escalate:'Not usually needed.',
    doc:'Lipemia, method used, comment.',
    local:'[LOCAL] Lipemia index limits and which analyzers use direct ISE.',
    deeper:[['Clinical Chemistry','Water, electrolytes and acid-base'],['Clinical Chemistry','Analyte methods and interferences']]
  },
  {
    id:'C8', day:'chem', cat:'Specimen problems', title:'High potassium, very low calcium',
    from:'Core lab tech', time:'06:10',
    page:'CORE LAB 4-3150 K 9.8 CA 3.1 ?EDTA',
    steps:[
      { say:'Tech: "Potassium 9.8, calcium 3.1, alkaline phosphatase very low. The patient was fine yesterday."',
        ask:'What is the likely cause?',
        options:[
          {t:'EDTA contamination (a lavender-top additive carried over, e.g., wrong order of draw): EDTA is potassium EDTA and binds calcium and magnesium.', g:'best',
           fb:'High K plus very low Ca (and low Mg, low ALP) in a well patient is the EDTA pattern.'},
          {t:'Kidney failure.', g:'poor',
           fb:'That would not drop calcium to 3.'},
          {t:'Hemolysis.', g:'ok',
           fb:'Raises potassium, but does not explain the very low calcium.'},
          {t:'Real: call a code.', g:'poor',
           fb:'Think artifact first, while making sure the team checks the patient.'}
        ]},
      { say:'',
        ask:'What do you do?',
        options:[
          {t:'Do not report the values as real; tell the team the sample looks EDTA-contaminated and ask for a redraw, drawing serum or heparin tubes before EDTA tubes.', g:'best',
           fb:'Order of draw: blood cultures, citrate, serum, heparin, EDTA, fluoride.'},
          {t:'Report them as critical values.', g:'unsafe',
           fb:'The team may give calcium or treat potassium unnecessarily.'},
          {t:'Correct the calcium for albumin.', g:'poor',
           fb:'That does not fix contamination.'},
          {t:'Ignore it.', g:'poor',
           fb:'Communicate and redraw.'}
        ]}
    ],
    teach:[
      'EDTA contamination: very high K, very low Ca, low Mg and ALP.',
      'Order of draw prevents additive carry-over.'
    ],
    escalate:'If the redraw is also abnormal.',
    doc:'Suspected EDTA contamination, redraw requested.',
    local:'[LOCAL] Order of draw poster and contamination comment.',
    deeper:[['Lab Management','Preanalysis'],['Clinical Chemistry','Analyte methods and interferences']]
  },
  {
    id:'C9', day:'chem', cat:'Interpreting results', title:'Fingerstick versus lab glucose',
    from:'RN, 6 East', time:'03:25',
    page:'6E 4-6630 FINGERSTICK 45 LAB GLUC 112 WHICH IS RIGHT',
    steps:[
      { say:'"The meter said 45, but the lab glucose drawn at the same time is 112. The patient is awake and fine."',
        ask:'What do you advise?',
        options:[
          {t:'The lab result is the reference. Meters can read falsely low with poor perfusion, a high hematocrit, or a bad fingerstick technique. Repeat the meter test properly, and the team treats the patient, not the number.', g:'best',
           fb:'Point-of-care meters are fast but less accurate, especially in critically ill patients.'},
          {t:'Trust the meter; it is newer.', g:'poor',
           fb:'The central lab method is more accurate.'},
          {t:'Average them.', g:'poor',
           fb:'Averages do not fix a wrong result.'},
          {t:'Give dextrose for the 45.', g:'poor',
           fb:'A well, awake patient with a lab glucose of 112 does not need it; the team decides.'}
        ]}
    ],
    teach:[
      'Point-of-care glucose is a screen; the lab method is the reference.',
      'Poor perfusion, hematocrit extremes and technique affect meters.'
    ],
    escalate:'If many meters disagree (possible device problem: tell the POC coordinator).',
    doc:'Advice given.',
    local:'[LOCAL] POC coordinator contact.',
    deeper:[['Lab Management','Point-of-care testing']]
  },
  {
    id:'M7', day:'micro', cat:'Specimen rejection', title:'Sputum rejected',
    from:'RN, MICU', time:'18:30',
    page:'MICU 4-8810 WHY WAS SPUTUM CX REJECTED',
    steps:[
      { say:'"The lab rejected our sputum culture. It said too many epithelial cells."',
        ask:'Explain:',
        options:[
          {t:'Many squamous epithelial cells mean the sample is mostly saliva, so the culture would grow mouth flora rather than the lung pathogen. Please collect a deep cough (or suction) sample.', g:'best',
           fb:'Labs screen sputum on Gram stain: many squamous cells and few neutrophils means a poor sample.'},
          {t:'The lab is being picky; resend the same sample.', g:'poor',
           fb:'The same sample has the same problem.'},
          {t:'Epithelial cells mean infection.', g:'poor',
           fb:'Neutrophils suggest infection; squamous cells suggest saliva.'},
          {t:'Treat with antibiotics instead.', g:'poor',
           fb:'Not your decision, and a good culture helps the team choose.'}
        ]}
    ],
    teach:[
      'Sputum quality: many squamous cells means saliva; many neutrophils supports a good sample.'
    ],
    escalate:'Not needed.',
    doc:'Advice given.',
    local:'[LOCAL] Sputum screening criteria.',
    deeper:[['Microbiology','Specimen acceptability']]
  },
  {
    id:'M8', day:'micro', cat:'Critical results', title:'Parasites on a blood smear',
    from:'Heme/micro tech', time:'01:45',
    page:'LAB 4-3500 ?MALARIA RING FORMS ED PT',
    steps:[
      { say:'Tech: "ED patient, fever after a trip to West Africa. I think I see ring forms on the smear."',
        ask:'What do you do?',
        options:[
          {t:'Treat it as a critical result: make sure the ED knows now, and that thick and thin smears are reviewed for species (especially P. falciparum) and percent parasitemia, plus a rapid antigen test if available.', g:'best',
           fb:'P. falciparum can kill within hours; the percent parasitemia guides treatment.'},
          {t:'Wait for the morning micro tech to confirm.', g:'unsafe',
           fb:'Malaria in a returning traveler is an emergency.'},
          {t:'Report "parasites seen" with no other details.', g:'ok',
           fb:'Report it now, then add species and parasitemia as soon as possible.'},
          {t:'Order a stool ova and parasites exam.', g:'poor',
           fb:'Malaria is diagnosed from blood.'}
        ]}
    ],
    teach:[
      'Possible malaria: urgent. Thick smear finds parasites; thin smear identifies species and parasitemia.',
      'One negative smear does not exclude malaria; repeat every 12–24 hours for three sets.'
    ],
    escalate:'Always tell the micro or heme attending.',
    doc:'Critical result, who received it.',
    local:'[LOCAL] After-hours malaria smear and rapid test process.',
    deeper:[['Microbiology','Blood and tissue parasites']]
  },
  {
    id:'M9', day:'micro', cat:'Collection and testing', title:'"Can we get sensitivities tonight?"',
    from:'ICU fellow', time:'21:55',
    page:'ICU 4-8800 NEED SENSITIVITIES ON BCX TONIGHT',
    steps:[
      { say:'"Blood culture turned positive this afternoon. Can you get the sensitivities tonight?"',
        ask:'What do you say?',
        options:[
          {t:'Explain the timeline: the organism must grow and be identified first; standard susceptibility testing takes roughly another 16–24 hours. Mention any rapid molecular results (e.g., mecA or other resistance markers) that may already be available.', g:'best',
           fb:'Set expectations and point to the rapid tests that can guide therapy sooner.'},
          {t:'Promise results by midnight.', g:'poor',
           fb:'Do not promise what the method cannot deliver.'},
          {t:'Tell them to use broad-spectrum antibiotics forever.', g:'poor',
           fb:'Not your call; give them the information.'},
          {t:'Ask the lab to skip identification.', g:'poor',
           fb:'Identification and susceptibility go together.'}
        ]}
    ],
    teach:[
      'Culture timeline: growth → Gram stain → identification → susceptibility (often another day).',
      'Rapid molecular panels can detect key resistance genes earlier.'
    ],
    escalate:'Not needed.',
    doc:'Advice given.',
    local:'[LOCAL] Which rapid blood culture panels run overnight.',
    deeper:[['Microbiology','Susceptibility testing: methods and interpretation']]
  },
  {
    id:'K6', day:'coag', cat:'Workup questions', title:'Is apixaban still on board?',
    from:'Anesthesia resident', time:'05:30',
    page:'ANES 4-7000 PT ON APIXABAN PT/PTT NORMAL OK FOR SPINAL?',
    steps:[
      { say:'"Patient took apixaban yesterday. PT and PTT are normal. Does that mean the drug is gone?"',
        ask:'What do you say?',
        options:[
          {t:'No. PT and PTT are not reliable for apixaban; a normal result does not exclude a meaningful drug level. A drug-calibrated anti-Xa level (if available) is better, and timing since the last dose matters. The procedure decision is anesthesia\'s.', g:'best',
           fb:'Direct oral anticoagulants are poorly reflected by routine clotting tests.'},
          {t:'Yes, normal PT/PTT means it is safe.', g:'unsafe',
           fb:'A normal PT/PTT can coexist with clinically important apixaban levels.'},
          {t:'Check an INR instead.', g:'poor',
           fb:'The INR is designed for warfarin.'},
          {t:'Give vitamin K to be safe.', g:'poor',
           fb:'Vitamin K does not reverse apixaban.'}
        ]}
    ],
    teach:[
      'Routine PT/PTT do not reliably measure DOACs.',
      'Drug-calibrated anti-Xa assays measure apixaban and rivaroxaban; thrombin time and dilute thrombin time detect dabigatran.'
    ],
    escalate:'If no drug-specific assay is available and a decision is urgent.',
    doc:'Advice given.',
    local:'[LOCAL] Availability of DOAC-calibrated anti-Xa assays.',
    deeper:[['Coagulation','Anticoagulant monitoring']]
  },
  {
    id:'K7', day:'coag', cat:'Specimen problems', title:'Clotted coag tube',
    from:'Coag tech', time:'00:50',
    page:'COAG 4-3400 PT/PTT TUBE CLOTTED',
    steps:[
      { say:'Tech: "The blue top has a visible clot. The nurse says just run what is liquid."',
        ask:'What do you advise?',
        options:[
          {t:'Reject it and recollect. Clotting consumes fibrinogen and factors, so results would be falsely prolonged or misleading.', g:'best',
           fb:'A clotted coag specimen is never valid.'},
          {t:'Run the liquid part.', g:'unsafe',
           fb:'The liquid part has already lost clotting factors.'},
          {t:'Add more citrate.', g:'poor',
           fb:'Too late; the clot has formed.'},
          {t:'Run only the PT.', g:'poor',
           fb:'All coag tests are affected.'}
        ]}
    ],
    teach:[
      'Clotted coag samples are rejected.',
      'Mix citrate tubes gently right after drawing.'
    ],
    escalate:'Not needed.',
    doc:'Rejection and recollection.',
    local:'[LOCAL] Coag specimen rejection criteria.',
    deeper:[['Coagulation','Screening tests and preanalytics']]
  },
  {
    id:'K8', day:'coag', cat:'Workup questions', title:'Platelets falling on heparin',
    from:'Medicine resident', time:'22:40',
    page:'MED RES 4-5500 PLT 180 TO 70 ON HEPARIN DAY 7',
    steps:[
      { say:'"Platelets went from 180 to 70 over three days. He\'s been on heparin for a week. No other good reason."',
        ask:'What do you think about?',
        options:[
          {t:'Heparin-induced thrombocytopenia (HIT): a 50% fall 5–10 days into heparin. Suggest scoring the clinical probability (4Ts) and sending a PF4/heparin antibody test; if suspicion is intermediate or high, the team stops all heparin and uses a non-heparin anticoagulant.', g:'best',
           fb:'HIT is a prothrombotic emergency. Clinical scoring comes first; the lab test confirms.'},
          {t:'Transfuse platelets.', g:'unsafe',
           fb:'Platelet transfusion is generally avoided in HIT unless bleeding.'},
          {t:'Switch to low-molecular-weight heparin.', g:'unsafe',
           fb:'LMWH cross-reacts; all heparin must stop if HIT is suspected.'},
          {t:'Ignore it; the count is above 50.', g:'poor',
           fb:'The fall and timing matter, not the absolute count.'}
        ]}
    ],
    teach:[
      'HIT: platelets fall by >50% 5–10 days after starting heparin; risk is clots, not bleeding.',
      '4Ts score, then PF4/heparin antibody testing (functional assay to confirm).'
    ],
    escalate:'Discuss with the coag attending if the team needs help with testing.',
    doc:'Advice given.',
    local:'[LOCAL] HIT testing availability and turnaround.',
    deeper:[['Coagulation','Platelet function and platelet disorders']]
  },
  {
    id:'H7', day:'heme', cat:'Urgent findings', title:'"Can someone look at the smear?"',
    from:'Pediatrics resident', time:'23:50',
    page:'PEDS RES 4-9900 CAN PATH LOOK AT SMEAR TONIGHT',
    steps:[
      { say:'"We have a kid with a mild anemia and a slightly low white count. Can someone look at the smear tonight?"',
        ask:'What do you ask first?',
        options:[
          {t:'What they are worried about, and whether it changes management tonight (e.g., new leukemia, hemolysis with schistocytes, malaria). If not urgent, the smear is reviewed in the morning.', g:'best',
           fb:'Urgency depends on the clinical question. Some smears truly cannot wait; many can.'},
          {t:'"Sure, I\'ll come in now."', g:'ok',
           fb:'Fine if urgent, but find out the question first.'},
          {t:'"We never look at smears at night."', g:'poor',
           fb:'Some cases need it. Ask first.'},
          {t:'Tell them to repeat the CBC.', g:'poor',
           fb:'Does not answer their question.'}
        ]}
    ],
    teach:[
      'Urgent smear review: suspected new acute leukemia, TTP/schistocytes, malaria.',
      'Ask what question the smear should answer.'
    ],
    escalate:'If you think it is urgent and you need help reading it.',
    doc:'Request, reason, plan.',
    local:'[LOCAL] After-hours smear review policy.',
    deeper:[['Hematology','Peripheral smear review']]
  },
  {
    id:'H8', day:'heme', cat:'Critical values', title:'Critical hemoglobin',
    from:'Heme tech', time:'04:05',
    page:'HEME 4-3500 CRIT HGB 5.2 PREV 10.9',
    steps:[
      { say:'Tech: "Hemoglobin 5.2. Yesterday it was 10.9. White cells and platelets also dropped by about half."',
        ask:'What do you think about first?',
        options:[
          {t:'Possible dilution (drawn above an IV) since all three cell lines fell together. Call the nurse now: ask how it was drawn and whether the patient is bleeding; get a repeat. Make sure the team gets the critical value.', g:'best',
           fb:'All counts falling by the same proportion suggests dilution. But a real drop is dangerous, so communicate quickly.'},
          {t:'Report it and do nothing else.', g:'ok',
           fb:'Call it, and also ask about the draw.'},
          {t:'Assume it is wrong and do nothing.', g:'unsafe',
           fb:'If real, the patient may be bleeding.'},
          {t:'Order blood without telling anyone.', g:'unsafe',
           fb:'Not your call; inform the team.'}
        ]}
    ],
    teach:[
      'All cell lines falling proportionally suggests IV dilution.',
      'Critical values are communicated even when an artifact is suspected.'
    ],
    escalate:'If the repeat confirms a real drop and the team is unsure.',
    doc:'Critical value, who received it, repeat requested.',
    local:'[LOCAL] Critical hemoglobin threshold.',
    deeper:[['Hematology','CBC and analyzer flags']]
  },
  {
    id:'H9', day:'heme', cat:'Specimens and body fluids', title:'Bloody spinal fluid',
    from:'Hematology tech', time:'02:25',
    page:'HEME 4-3500 CSF TUBE 1 RBC 12000 TUBE 4 RBC 300',
    steps:[
      { say:'Tech: "CSF red cells: 12,000 in tube 1, 300 in tube 4. The ED wants to know if this is a bleed."',
        ask:'What do you say?',
        options:[
          {t:'Falling red cells from the first to the last tube favors a traumatic tap. A subarachnoid hemorrhage usually gives similar counts in all tubes, and xanthochromia (yellow supernatant after spinning) supports a true bleed.', g:'best',
           fb:'Compare tube 1 with tube 4, and check for xanthochromia.'},
          {t:'It is definitely a subarachnoid hemorrhage.', g:'poor',
           fb:'The clearing pattern favors a traumatic tap.'},
          {t:'CSF red cells are always normal.', g:'poor',
           fb:'Normal CSF has essentially no red cells.'},
          {t:'Recommend repeating the tap immediately.', g:'poor',
           fb:'Interpret what you have first; the team decides.'}
        ]}
    ],
    teach:[
      'Traumatic tap: red cells fall from tube 1 to tube 4.',
      'Xanthochromia suggests blood has been there for hours (true hemorrhage).'
    ],
    escalate:'Not usually needed.',
    doc:'Interpretation given.',
    local:'[LOCAL] Whether xanthochromia is reported overnight.',
    deeper:[['Urinalysis','Cerebrospinal fluid']]
  },
  {
    id:'G1', day:'heme', cat:'Molecular tests', title:'STAT FISH for possible APL',
    from:'Heme-onc fellow', time:'22:10',
    page:'HEME ONC 4-6120 NEW AML ?APL NEED PML-RARA FISH TONIGHT',
    steps:[
      { say:'Fellow: "New patient with blasts and low fibrinogen. We think it\'s APL. Can you run the PML::RARA FISH tonight so we know whether to start ATRA?"',
        ask:'What do you say first?',
        options:[
          {t:'Do not wait for the FISH: ATRA should start now on suspicion. I will make sure the right sample is collected and get the testing started.', g:'best',
           fb:'APL kills by bleeding in the first days. Treatment starts on clinical and smear suspicion; genetic confirmation follows.'},
          {t:'Hold ATRA until the FISH result confirms APL.', g:'unsafe',
           fb:'Waiting for confirmation delays life-saving treatment while the patient can bleed.'},
          {t:'FISH is a send-out, so there is nothing we can do tonight.', g:'poor',
           fb:'Even if it is run tomorrow, the sample and the treatment decision matter tonight.'},
          {t:'Order a karyotype instead: it looks at every chromosome, so it is faster and more complete than FISH, and the team can decide on ATRA once it is back.', g:'poor',
           fb:'A karyotype needs cells grown in culture and takes days. FISH is the faster test.'}
        ]},
      { say:'Fellow: "OK, ATRA is ordered. What do you need from us?"',
        ask:'What sample do you ask for?',
        options:[
          {t:'Bone marrow aspirate or blood in a sodium heparin (green top) tube for FISH and karyotype, plus an EDTA tube for PCR, kept at room temperature.', g:'best',
           fb:'Living cells for cytogenetics (heparin), DNA or RNA for PCR (EDTA). Do not refrigerate or fix them.'},
          {t:'Any tube, sent on ice.', g:'poor',
           fb:'Tube type matters, and cytogenetics samples should not be iced.'},
          {t:'A piece of the marrow core in formalin.', g:'poor',
           fb:'Formalin kills cells; it is fine for histology, not for karyotype.'},
          {t:'Nothing tonight. ATRA does not change the cells, so the morning team can collect a fresh marrow aspirate in whatever tube the lab prefers once it opens.', g:'poor',
           fb:'Collect the sample now, ideally before treatment changes the cells.'}
        ]}
    ],
    teach:[
      'Suspected APL: ATRA starts on suspicion. Never wait for genetics.',
      'FISH works on non-dividing cells and gives an answer in hours to a day; a karyotype takes days.',
      'Cytogenetics and FISH: sodium heparin, room temperature. PCR: EDTA.'
    ],
    escalate:'Always tell the hemepath attending about a possible APL tonight.',
    doc:'Possible APL; advised ATRA without waiting for FISH; samples requested (heparin and EDTA); hemepath attending informed.',
    local:'[LOCAL] Whether PML::RARA FISH or PCR can be run overnight or on weekends, and who to call.',
    deeper:[['Molecular and Oncology','Cytogenetics'],['Hematopathology','Acute leukemia and APL']]
  },
  {
    id:'G2', day:'heme', cat:'Molecular tests', title:'BCR::ABL1 level went up',
    from:'RN, Heme clinic', time:'15:40',
    page:'HEME CLINIC 4-7710 BCR-ABL 0.05% LAST TIME NOW 0.2% IS THIS BAD',
    steps:[
      { say:'Nurse: "A CML patient on imatinib had a BCR::ABL1 of 0.05% three months ago. Today it is 0.2%. The patient is asking if the leukemia is back."',
        ask:'What do you say?',
        options:[
          {t:'It has risen and is now above the 0.1% major molecular response level. It needs a repeat test and review by the oncologist; I will make sure the molecular attending knows.', g:'best',
           fb:'A confirmed rise, especially loss of major molecular response, changes management. The oncologist decides, with a repeat to confirm.'},
          {t:'Tell the patient the leukemia has relapsed.', g:'unsafe',
           fb:'One value is not a diagnosis, and the treating team should talk to the patient.'},
          {t:'Changes this small are within the normal variation of the test, so it can be ignored until the next routine check in three months, without telling anyone about it.', g:'poor',
           fb:'A four-fold rise crossing 0.1% is meaningful and should be confirmed.'},
          {t:'Switch the patient to a different drug.', g:'unsafe',
           fb:'Treatment decisions belong to the oncologist.'}
        ]},
      { say:'Nurse: "What does the IS after the number mean?"',
        ask:'How do you explain it?',
        options:[
          {t:'International Scale: results are converted to a shared scale so labs can be compared, and 0.1% IS marks major molecular response.', g:'best',
           fb:'IS lets a patient\'s numbers be followed between laboratories.'},
          {t:'It means "insufficient sample".', g:'poor',
           fb:'It stands for the International Scale.'},
          {t:'It is the patient\'s blood type.', g:'poor',
           fb:'It has nothing to do with blood type.'},
          {t:'Internal standard: it means the control gene did not amplify well, so the number is unreliable and the test should be repeated on a fresh sample before anyone uses it.', g:'poor',
           fb:'It is the International Scale, not a quality flag.'}
        ]}
    ],
    teach:[
      'BCR::ABL1 is measured by quantitative RT-PCR (from RNA) and reported on the International Scale.',
      'Major molecular response (MMR) is 0.1% IS or lower; loss of MMR is confirmed with a repeat.',
      'Interpret the trend; leave treatment and patient conversations to the oncologist.'
    ],
    escalate:'Tell the molecular or hemepath attending about a rise that crosses a response threshold.',
    doc:'Result explained to clinic nurse; repeat and oncology review advised; molecular attending informed.',
    local:'[LOCAL] Who signs out BCR::ABL1 results and how changes are reported.',
    deeper:[['Molecular and Oncology','Hematopoietic molecular: the CP view'],['Molecular and Oncology','Amplification technologies']]
  },
  {
    id:'G3', day:'heme', cat:'Molecular tests', title:'Germline test after a transplant',
    from:'Genetic counselor', time:'11:05',
    page:'GENETICS 4-5530 GERMLINE PANEL ON BLOOD PT S/P ALLO SCT OK?',
    steps:[
      { say:'Counselor: "We want a germline cancer panel on this patient, but they had an allogeneic stem cell transplant last year. Is a blood sample OK?"',
        ask:'What do you say?',
        options:[
          {t:'No: after an allogeneic transplant the blood cells come from the donor, so you would test the donor\'s DNA. Use cultured skin fibroblasts; I will confirm with the molecular attending.', g:'best',
           fb:'Blood is donor-derived after an allogeneic transplant. Skin fibroblasts are the usual germline source.'},
          {t:'Yes, blood is always the right sample for germline testing.', g:'unsafe',
           fb:'This would report the donor\'s genes as the patient\'s.'},
          {t:'Use a cheek swab instead: it contains only the patient\'s own lining cells and no blood, so it is the standard germline sample after any kind of transplant, with no exceptions.', g:'poor',
           fb:'Cheek swabs contain white cells from saliva, which can be donor-derived.'},
          {t:'Wait five years until the donor cells are gone.', g:'poor',
           fb:'Engrafted donor cells do not go away; that is the goal of the transplant.'}
        ]},
      { say:'Counselor: "How would anyone know how much of the blood is donor?"',
        ask:'What test answers that?',
        options:[
          {t:'Chimerism testing: it compares short tandem repeat (STR) markers between the patient\'s pre-transplant sample and the donor.', g:'best',
           fb:'STR-based chimerism gives the percentage of donor cells.'},
          {t:'A blood type.', g:'poor',
           fb:'ABO can change after transplant, but it does not give a percentage.'},
          {t:'A complete blood count.', g:'poor',
           fb:'The CBC cannot tell donor cells from patient cells.'},
          {t:'A karyotype of the marrow: donor and patient chromosomes always look different under the microscope, so counting them gives the share of donor cells in every case.', g:'poor',
           fb:'Chimerism compares DNA markers in blood or marrow.'}
        ]}
    ],
    teach:[
      'After an allogeneic transplant, blood and marrow are donor-derived.',
      'Germline testing then needs a non-blood tissue, usually cultured skin fibroblasts.',
      'Chimerism (STR analysis) measures the percentage of donor cells.'
    ],
    escalate:'Confirm unusual sample requests with the molecular attending.',
    doc:'Advised against blood for germline testing after allogeneic transplant; fibroblasts suggested; molecular attending informed.',
    local:'[LOCAL] Which germline sample types the lab or reference lab accepts.',
    deeper:[['Molecular and Oncology','Identity analysis']]
  },
  {
    id:'G4', day:'heme', cat:'Molecular tests', title:'Waiting for HLA-B*57:01',
    from:'Pharmacist, ID clinic', time:'14:20',
    page:'PHARMACY 4-2290 HLA-B5701 PENDING CAN WE START ABACAVIR',
    steps:[
      { say:'Pharmacist: "The HIV team wants to start abacavir today. The HLA-B*57:01 test is still pending. Can they go ahead?"',
        ask:'What do you say?',
        options:[
          {t:'Not until the result is back: carriers of HLA-B*57:01 are at high risk of a severe hypersensitivity reaction. I will check when it will be resulted.', g:'best',
           fb:'Screening before abacavir is standard of care; a positive result means do not give it.'},
          {t:'Start it; the test is only for research.', g:'unsafe',
           fb:'The test prevents a potentially fatal reaction.'},
          {t:'Start it today and stop if a rash, fever or stomach symptoms appear; the reaction is easy to recognize and always goes away once the drug is stopped.', g:'unsafe',
           fb:'Re-exposure after a reaction can be fatal; screening is meant to prevent the first one.'},
          {t:'Order a CBC instead.', g:'poor',
           fb:'A CBC does not predict abacavir hypersensitivity.'}
        ]}
    ],
    teach:[
      'Pharmacogenomic tests can decide whether a drug is safe to start.',
      'HLA-B*57:01 positive: do not give abacavir.',
      'Know the turnaround time so the team can plan.'
    ],
    escalate:'Not usually needed; tell the attending if the team plans to start before the result.',
    doc:'Advised waiting for HLA-B*57:01 before abacavir; turnaround time given.',
    local:'[LOCAL] HLA-B*57:01 turnaround time and whether it is sent out.',
    deeper:[['Molecular and Oncology','Pharmacogenomics I']]
  },
  {
    id:'G5', day:'heme', cat:'Molecular tests', title:'Where is the EGFR result?',
    from:'Thoracic surgeon', time:'16:50',
    page:'THORACIC 4-8840 EGFR ON LUNG BX SENT 3 DAYS AGO WHERE IS IT',
    steps:[
      { say:'Surgeon: "The lung biopsy went for EGFR testing three days ago. Why is there no result? The patient is anxious."',
        ask:'What do you say?',
        options:[
          {t:'Let me check its status. Sequencing panels usually take one to two weeks, and the block also has to have enough tumor. I will call back with a realistic date.', g:'best',
           fb:'Check, give a real turnaround time, and do not promise what the lab cannot deliver.'},
          {t:'It should have been back in a day; the lab must have lost it.', g:'poor',
           fb:'Most sequencing panels take longer than a day; check before blaming anyone.'},
          {t:'Tell the surgeon the result will definitely be back by tomorrow morning so the patient can stop worrying, and ask the lab to hurry it along for you.', g:'poor',
           fb:'Do not promise a time you have not confirmed.'},
          {t:'Tell the surgeon to start treatment without the result.', g:'unsafe',
           fb:'Targeted therapy depends on the result; that decision belongs to oncology.'}
        ]},
      { say:'Molecular tech: "The block has only about 5% tumor cells."',
        ask:'Why does that matter?',
        options:[
          {t:'With so little tumor, a real mutation may be too diluted to detect: a false negative. The pathologist may choose another block or a different test.', g:'best',
           fb:'Low tumor content lowers the variant allele fraction below what the assay can detect.'},
          {t:'It does not matter; sequencing finds everything.', g:'poor',
           fb:'Every assay has a limit of detection.'},
          {t:'It means the patient does not have cancer.', g:'poor',
           fb:'It describes the sample, not the patient.'},
          {t:'Quietly switch the test to a blood sample instead, since blood always has plenty of tumor DNA, and do not bother the pathologist or the team about the change.', g:'poor',
           fb:'Changes in testing are decided with the pathologist and the team.'}
        ]}
    ],
    teach:[
      'Sequencing panels on tumor blocks often take 1–2 weeks.',
      'Tumor content matters: too few tumor cells can give a false negative.',
      'Check the status and give a real date before you call back.'
    ],
    escalate:'Tell the molecular attending if a sample is inadequate or a result is overdue.',
    doc:'Status checked; turnaround time and tumor content issue explained.',
    local:'[LOCAL] Turnaround time for tumor panels and minimum tumor content.',
    deeper:[['Molecular and Oncology','Solid tumors I'],['Molecular and Oncology','Sequencing and postgenomic technologies']]
  },
  {
    id:'G6', day:'heme', cat:'Molecular tests', title:'STAT factor V Leiden',
    from:'Medicine resident', time:'01:30',
    page:'MED 4-4410 NEW DVT NEED FACTOR V LEIDEN STAT BEFORE HEPARIN',
    steps:[
      { say:'Resident: "New DVT. Can you run factor V Leiden STAT? We want the result before we start heparin."',
        ask:'What do you say?',
        options:[
          {t:'Start the heparin now; factor V Leiden does not change acute treatment. It is a DNA test, so it can be done later, even on anticoagulation.', g:'best',
           fb:'Inherited thrombophilia testing never delays acute anticoagulation, and DNA results are not affected by heparin or the clot.'},
          {t:'Hold the heparin until the result is back.', g:'unsafe',
           fb:'Delaying treatment of a DVT is dangerous.'},
          {t:'Yes, we can run it STAT tonight.', g:'poor',
           fb:'It is not an emergency test and would not change tonight\'s plan.'},
          {t:'Draw it before the heparin starts, because once the patient is anticoagulated the factor V Leiden result becomes falsely positive and cannot be interpreted at all.', g:'poor',
           fb:'Genetic tests are not affected by anticoagulants; functional clotting assays are.'}
        ]}
    ],
    teach:[
      'Thrombophilia genetic testing does not guide acute treatment.',
      'DNA tests (factor V Leiden, prothrombin G20210A) can be done any time, even on anticoagulants.',
      'Functional tests (protein C, protein S, antithrombin) are affected by the clot and by anticoagulants.'
    ],
    escalate:'Not needed.',
    doc:'Advised starting anticoagulation; factor V Leiden can be tested later.',
    local:'[LOCAL] Whether inpatient thrombophilia testing needs approval.',
    deeper:[['Molecular and Oncology','Genetic disease I']]
  }
  ]
};
