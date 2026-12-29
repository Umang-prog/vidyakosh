export const UI_STRINGS = {
      brandTitle: { en: "VidyaKosh", hi: "विद्याकोश" },
      brandSub: { en: "Gūḍha Vidyā · Secret Knowledge Sanctuary", hi: "गूढ़ विद्या · गुप्त ज्ञान का महा-लोक" },
      searchBtn: { en: "Archive", hi: "कोश खोज" },
      threadsBtn: { en: "Synthesis", hi: "समन्वय" },
      motionBtn: { en: "Motion", hi: "गति" },
      eyebrow: { en: "INITIATION · प्रवेश द्वार", hi: "दीक्षा · ज्ञान लोक प्रवेश" },
      heroHeading: {
        en: "Enter the Inner Architecture of Reality",
        hi: "अस्तित्व की गहनतम आंतरिक संरचना में प्रवेश करें"
      },
      heroLead: {
        en: "A mature bilingual sanctuary uniting every layer of the human mind, quantum field theory, pure mathematics, philosophy, Khagolshastra, Siddhantic canons, chemistry, biology, cosmology, and deep geological time — calibrated from foundational clarity to PhD scholar frontier.",
        hi: "मानव मन की प्रत्येक परत, क्वांटम क्षेत्र सिद्धांत, शुद्ध गणित, दर्शनशास्त्र, खगोलशास्त्र, सिद्धान्त-ग्रंथ, रसायन, जीवविज्ञान, ब्रह्माण्ड और भूविज्ञान को जोड़ने वाला परिपक्व द्विभाषी ज्ञान-लोक — स्नातक से पीएचडी (PhD) शोध स्तर तक।"
      },
      depthLabel: { en: "Epistemic Depth · ज्ञान स्तर", hi: "ज्ञान की गहराई · स्तर चुनें" },
      realmsTitle: { en: "Three Concentric Realms · त्रि-लोक", hi: "तीन संकेन्द्रित ज्ञान-लोक" },
      tabAll: { en: "All 14", hi: "समस्त 14" },
      tabMind: { en: "Mind & Ancient", hi: "मन एवं प्राचीन" },
      tabLaw: { en: "Formal & Physical", hi: "गणित व विज्ञान" },
      tabCosmos: { en: "Cosmos & Siddhanta", hi: "ब्रह्माण्ड व सिद्धान्त" },
      hoverHint: { en: "Hover or tap any orbital node to inspect its secret bridges", hi: "किसी भी कक्षीय बिंदु पर जाएँ या चुनें" },
      enterOrb: { en: "Enter Selected Realm →", hi: "चयनित कक्ष में प्रवेश →" },
      gridTitle: { en: "The Fourteen Sanctum Chambers", hi: "चतुर्दश गूढ़ ज्ञान-कक्ष" },
      gridSub: {
        en: "Select any discipline to enter its multi-layered chamber, interactive simulation lab, and PhD seminar inquiry.",
        hi: "किसी भी विषय में प्रवेश कर उसका शोध-स्तर, जीवंत प्रयोगशाला और तत्व-परीक्षा देखें।"
      },
      backObs: { en: "Observatory", hi: "वेधशाला" },
      axiomHeading: { en: "Canonical Formulation · मूल सूत्र", hi: "मूल सूत्र एवं सिद्धांत" },
      trialHeading: { en: "Scholar’s Inquiry · तत्व-परीक्षा", hi: "विद्वत तत्व-परीक्षा" },
      bridgesHeading: { en: "Secret Inter-Realm Bridges · अंतः-संबंध", hi: "अंतः-विषयक गुप्त सेतु" },
      bridgesSub: {
        en: "Jump directly across unified epistemic threads connecting this chamber to other sciences.",
        hi: "इस विषय को अन्य विज्ञानों और दर्शन से जोड़ने वाले गहरे सेतुओं पर जाएँ।"
      }
    };

    export const DEPTH_META = {
      student: { en: "Level I · Student Foundation", hi: "स्तर १ · स्नातक आधार" },
      master: { en: "Level II · Master & Graduate Synthesis", hi: "स्तर २ · स्नातकोत्तर गहनता" },
      phd: { en: "Level III · Master Scholar / PhD Frontier", hi: "स्तर ३ · तत्व-शोध / PhD" }
    };

    export const REALM_LABELS = {
      mind: { en: "Inner Sanctum · Mind & Antiquity", hi: "अंतः-लोक · मन व प्राचीनता" },
      law: { en: "Middle Ring · Formal & Natural Law", hi: "मध्य-वलय · गणित व प्रकृति नियम" },
      cosmos: { en: "Outer Horizon · Cosmos, Siddhanta & Earth", hi: "बाह्य क्षितिज · ब्रह्माण्ड व सिद्धान्त" }
    };

    // Full 14 Disciplines with Student, Master, and PhD Depth in Both English and Hindi
    export const DISCIPLINES = [
      {
        id: "human-mind",
        realm: "mind",
        glyph: "ॐ",
        colorVar: "--chart-1",
        orbitRing: 0,
        angle: 0.2,
        labType: "mind-layers",
        title: { en: "Human Mind: Every Layer", hi: "मानव मन की समस्त परतें" },
        subtitle: { en: "Conscious, Subconscious, Unconscious, DMN & Turiya", hi: "जाग्रत, स्वप्न, सुषुप्ति, अवचेतन एवं तुरीय" },
        essence: {
          en: "From thalamocortical sensory binding to non-dual witness awareness.",
          hi: "थैलेमोकॉर्टिकल संवेदन से अद्वैत साक्षी-चेतना (तुरीय) तक की यात्रा।"
        },
        connections: [
          { targetId: "psychology", bridge: { en: "Predictive coding meets cognitive-affective schemas", hi: "प्रिडिक्टिव कोडिंग और अवचेतन संस्कारों का मिलन" } },
          { targetId: "philosophy", bridge: { en: "Chalmers' Hard Problem meets Mandukya Upanishad's 4 states", hi: "चेतना की कठिन समस्या बनाम माण्डूक्य उपनिषद के चतुष्पाद" } },
          { targetId: "quantum", bridge: { en: "Observer-system cut & decoherence vs. Sakshi-Chaitanya", hi: "प्रेक्षक-तंत्र सीमा और साक्षी चेतना की तुलना" } }
        ],
        levels: {
          student: {
            thesis: {
              en: "The human mind is not a single spotlight; it operates as a stratified hierarchy. Wakefulness (Jagrat) handles focused executive attention via the prefrontal cortex; the subconscious (Swapna / automatic memory) runs emotional habits, language, and dream simulation; and the deep unconscious regulates autonomic survival, implicit procedural memory, and homeostatic drives.",
              hi: "मानव मन कोई एकल प्रकाश-पुंज नहीं, बल्कि बहु-स्तरीय तंत्र है। जाग्रत अवस्था (प्रीफ्रंटल कॉर्टेक्स) तार्किक ध्यान संभालती है; अवचेतन (स्वप्न/स्वचालित स्मृति) भावनात्मक आदतें और स्वप्न रचता है; तथा गहन अचेतन (सुषुप्ति व स्वायत्त तंत्र) जीवन-रक्षा और अंतर्निहित स्मृतियों का संचालन करता है।"
            },
            formula: {
              expr: "Mind Architecture = Waking (Jagrat) ⊃ Subconscious (Vāsanā) ⊃ Deep Unconscious (Sushupti)",
              note: { en: "Classical functional stratification across neuroscience & Upanishadic psychology.", hi: "तंत्रिका-विज्ञान व उपनिषद मनोविज्ञान का आधारभूत स्तरीकरण।" }
            },
            pillars: [
              {
                title: { en: "1. Conscious Working Workspace", hi: "१. जाग्रत कार्यकारी चेतना" },
                body: { en: "Limited to ~4–7 chunks in working memory; mediated by frontoparietal attention networks that filter millions of bits of sensory input per second.", hi: "कार्यकारी स्मृति एक समय में लगभग ४–७ इकाइयों को धारण करती है; फ्रंटोपैरिएटल नेटवर्क प्रति सेकंड लाखों संवेदी संकेतों को छानता है।" }
              },
              {
                title: { en: "2. Subconscious & Implicit Conditioning", hi: "२. अवचेतन एवं संस्कार-प्रवाह" },
                body: { en: "Basal ganglia and limbic circuits store emotional associations (Sanskaras) that trigger reactions milliseconds before conscious awareness notices them.", hi: "बेसल गैंग्लिया और लिम्बिक तंत्र भावनात्मक संस्कारों को संचित रखते हैं, जो सचेत विचार से मिलीसेकंड पहले प्रतिक्रिया दे देते हैं।" }
              }
            ],
            inquiry: {
              q: { en: "Why does conscious attention feel narrower than subconscious processing?", hi: "सचेत ध्यान अवचेतन प्रसंस्करण की तुलना में सीमित क्यों प्रतीत होता है?" },
              options: [
                { en: "Consciousness acts as a serial bottleneck integrating global workspace signals for deliberate action.", hi: "चेतना ग्लोबल वर्कस्पेस में संकेतों को एकीकृत कर निर्णय लेने वाला क्रमिक द्वार है।" },
                { en: "Because the unconscious stops working during waking hours.", hi: "क्योंकि जाग्रत अवस्था में अचेतन मन निष्क्रिय हो जाता है।" }
              ],
              answer: 0,
              rationale: { en: "Global Workspace Theory shows conscious broadcast serializes high-priority information while parallel subconscious networks run sensory and motor routines.", hi: "ग्लोबल वर्कस्पेस सिद्धांत के अनुसार सचेत मन मुख्य निर्णय के लिए संकेतों को एकत्र करता है, जबकि समानांतर अवचेतन तंत्र पृष्ठभूमि में कार्यरत रहते हैं।" }
            }
          },
          master: {
            thesis: {
              en: "At graduate depth, the mind's layers map onto large-scale brain networks and classical Antahkarana (Manas, Buddhi, Ahankara, Chitta). The Default Mode Network (DMN: mPFC, PCC, angular gyrus) constructs the narrative self and mental time-travel; the Salience Network (anterior insula, dACC) switches between internal introspection and external executive control (CEN). Beneath egoic identity lies Jung's collective unconscious and Yogacara's Alaya-Vijnana (storehouse consciousness).",
              hi: "स्नातकोत्तर स्तर पर मन की परतें मस्तिष्क के वृहद नेटवर्कों और शास्त्रीय 'अंतःकरण चतुष्टय' (मन, बुद्धि, अहंकार, चित्त) से जुड़ती हैं। डिफ़ॉल्ट मोड नेटवर्क (DMN) 'आत्म-कथा' (Narrative Self) और भूत-भविष्य की कल्पना गढ़ता है; सैलियंस नेटवर्क आंतरिक और बाह्य ध्यान के बीच स्विच करता है। इसके नीचे युंग का सामूहिक अचेतन और योगाचार का 'आलय-विज्ञान' स्थित है।"
            },
            formula: {
              expr: "Antaḥkaraṇa = Manas (Sensory Synthesis) + Buddhi (Discernment) + Ahaṅkāra (Self-Model) + Citta (Memory Matrix)",
              note: { en: "Samkhya-Yoga cognitive architecture vs. Triple-Network Model (DMN ↔ SN ↔ CEN).", hi: "सांख्य-योग की अंतःकरण संरचना तथा आधुनिक ट्रिपल-नेटवर्क तंत्रिका मॉडल।" }
            },
            pillars: [
              {
                title: { en: "1. Triple-Network Dynamics & DMN", hi: "१. त्रि-नेटवर्क गतिकी एवं DMN" },
                body: { en: "Hyperactivity in the DMN correlates with rumination and rigid ego-boundaries; meditation and psychedelics measurably decouple PCC–mPFC oscillatory synchrony.", hi: "DMN की अति-सक्रियता मानसिक उलझन और कठोर अहं-भाव से जुड़ी है; गहन ध्यान से PCC और mPFC का दोलन-समन्वयन शांत होता है।" }
              },
              {
                title: { en: "2. Alaya-Vijnana & Predictive Priors", hi: "२. आलय-विज्ञान एवं पूर्व-धारणाएँ" },
                body: { en: "In Yogacara Buddhism, the 8th consciousness holds karmic seeds (Bija) that bias perception—mirroring Bayesian generative priors shaped over evolutionary and developmental time.", hi: "योगाचार बौद्ध दर्शन में आठवां विज्ञान (आलय-विज्ञान) बीजों को धारण करता है जो प्रत्यक्ष अनुभव को मोड़ते हैं—यह बेजियन जनरेटिव प्रायर्स (Priors) के समतुल्य है।" }
              }
            ],
            inquiry: {
              q: { en: "Which neural network acts as the dynamic switch between internal autobiographical thought and external task focus?", hi: "आंतरिक आत्म-चिंतन और बाह्य कार्य-केंद्रण के बीच स्विच का कार्य कौन सा नेटवर्क करता है?" },
              options: [
                { en: "Salience Network (anterior insula & dorsal ACC)", hi: "सैलियंस नेटवर्क (एंटीरियर इंसुला और डॉर्सल ACC)" },
                { en: "Primary visual cortex (V1)", hi: "प्राथमिक दृश्य प्रांतस्था (V1)" }
              ],
              answer: 0,
              rationale: { en: "Menon's Triple-Network Model identifies the anterior insula-anchored Salience Network as the dynamic gatekeeper toggling DMN and CEN.", hi: "मेनन के ट्रिपल-नेटवर्क मॉडल में सैलियंस नेटवर्क DMN और CEN के बीच गतिशील स्विच का कार्य करता है।" }
            }
          },
          phd: {
            thesis: {
              en: "At the PhD & Tattva frontier, the deepest layer—Turiya (the Fourth) in the Mandukya Upanishad or Pure Witness (Sakshi)—is not another phenomenal state alongside waking, dreaming, and dreamless sleep, but the invariant background field in which states arise and dissolve. Formally, Integrated Information Theory (IIT 4.0) attempts to quantify consciousness via maximal irreducible cause-effect structure (Φ), while Active Inference models the self as an emergent Markov blanket minimizing variational free energy F across nested temporal scales.",
              hi: "पीएचडी व तत्वज्ञान स्तर पर अंतिम परत 'तुरीय' (माण्डूक्य उपनिषद) जाग्रत, स्वप्न और सुषुप्ति के समान कोई चौथी अवस्था नहीं, बल्कि वह अपरिवर्तनीय अधिष्ठान है जिसमें ये तीनों अवस्थाएँ उदित व विलीन होती हैं। आधुनिक विज्ञान में IIT 4.0 इसे अधिकतम अपरिवर्तनीय कारण-प्रभाव संरचना (Φ) से मापता है, जबकि एक्टिव इन्फ़रेंस 'स्व' को नेस्टेड मार्कोव ब्लैंकेट पर वेरिएशनल फ्री एनर्जी F न्यूनतम करने वाली प्रक्रिया मानता है।"
            },
            formula: {
              expr: "F[q, y] = D_KL(q(s) || p(s)) - E_q[ln p(y|s)] ≥ -ln p(y)   |   Φ(S) = min_cut D(p(S_t|S_{t-1}) || ∏ p_i)",
              note: { en: "Variational Free Energy bound (self-evidencing mind) & Integrated Information irreducibility.", hi: "वेरिएशनल फ्री एनर्जी सीमा (सक्रिय अनुमान) तथा समेकित सूचना सिद्धांत (Φ)।" }
            },
            pillars: [
              {
                title: { en: "1. Phenomenal Binding vs. Non-Dual Witness", hi: "१. प्रतीयमान बंधन बनाम अद्वैत साक्षी" },
                body: { en: "When the self-referential Markov blanket temporarily dissolves (as in Nirodha-Samapatti or deep cessation), cortical gamma synchrony drops while subject-object duality collapses—challenging purely representationalist theories of mind.", hi: "जब आत्म-संदर्भित मार्कोव ब्लैंकेट अस्थायी रूप से विलीन होता है (निरोध-समापत्ति), तो विषय-विषयी द्वैत समाप्त हो जाता है—जो केवल प्रतिनिधित्व-आधारित मन सिद्धांतों को चुनौती देता है।" }
              },
              {
                title: { en: "2. Kleshas, Vrittis & Attractor Landscapes", hi: "२. चित्त-वृत्तियाँ एवं डायनामिकल अट्रैक्टर" },
                body: { en: "Patanjali's 'Yogaś citta-vṛtti-nirodhaḥ' can be framed in dynamical systems theory as flattening high-entropy emotional attractor basins so the phase-space trajectory rests in zero-curvature equilibrium.", hi: "पतंजलि के 'योगश्चित्तवृत्तिनिरोधः' को डायनामिकल सिस्टम्स में उच्च-एन्ट्रॉपी अट्रैक्टर घाटियों के समतलीकरण के रूप में देखा जा सकता है।" }
              }
            ],
            inquiry: {
              q: { en: "In Active Inference, what mathematically separates an agent's internal mental states from external reality?", hi: "एक्टिव इन्फ़रेंस में आंतरिक मानसिक अवस्थाओं को बाह्य जगत से गणितीय रूप से कौन अलग करता है?" },
              options: [
                { en: "A Markov blanket (sensory & active boundary states mediating conditional independence)", hi: "मार्कोव ब्लैंकेट (संवेदी व सक्रिय सीमा अवस्थाएँ जो सशर्त स्वतंत्रता बनाती हैं)" },
                { en: "A purely physical skull barrier with no statistical coupling", hi: "केवल कपाल की भौतिक हड्डी बिना किसी सांख्यिकीय युग्मन के" }
              ],
              answer: 0,
              rationale: { en: "Friston's formalism defines self-organizing systems via Markov blankets (sensory + active states) rendering internal states conditionally independent of external states.", hi: "फ्रिस्टन के सिद्धांत में मार्कोव ब्लैंकेट संवेदी और सक्रिय अवस्थाओं के माध्यम से आंतरिक व बाह्य अवस्थाओं की सांख्यिकीय सीमा तय करता है।" }
            }
          }
        }
      },

      {
        id: "psychology",
        realm: "mind",
        glyph: "Ψ",
        colorVar: "--chart-2",
        orbitRing: 0,
        angle: 1.75,
        labType: "mind-layers",
        title: { en: "Psychology & Depth Cognition", hi: "मनोविज्ञान एवं गहन संज्ञान" },
        subtitle: { en: "Cognitive Architecture, Jungian Shadow & Neuroplasticity", hi: "संज्ञानात्मक संरचना, युंग का छाया-मन व न्यूरोप्लास्टिसिटी" },
        essence: {
          en: "How the brain predicts reality, represses shadow, and rewires trauma.",
          hi: "मस्तिष्क कैसे यथार्थ का अनुमान लगाता है, छाया को दबाता है और स्वयं को पुनः गढ़ता है।"
        },
        connections: [
          { targetId: "human-mind", bridge: { en: "Shadow integration maps directly to dissolving subconscious Vasanas", hi: "छाया एकीकरण अवचेतन वासनाओं के शोधन से जुड़ा है" } },
          { targetId: "biology", bridge: { en: "BDNF, amygdala-HPA axis & epigenetic trauma transmission", hi: "BDNF, एमिग्डाला और आघात का एपिजेनेटिक संचरण" } }
        ],
        levels: {
          student: {
            thesis: {
              en: "Modern psychology studies the architecture of perception, emotion, bias, and behavior. Dual-process theory distinguishes fast intuitive heuristics (System 1) from effortful analytical deliberation (System 2). Meanwhile, attachment theory shows how early caregiver reliability calibrates lifelong emotional regulation.",
              hi: "आधुनिक मनोविज्ञान प्रत्यक्ष, भावना, पूर्वाग्रह और व्यवहार की संरचना का अध्ययन करता है। द्वि-प्रक्रिया सिद्धांत तीव्र सहज अनुमान (System 1) को सचेत तार्किक विश्लेषण (System 2) से अलग करता है, जबकि लगाव सिद्धांत दर्शाता है कि प्रारंभिक संबंध जीवन-भर की भावनात्मक स्थिरता तय करते हैं।"
            },
            formula: {
              expr: "Behavior = f(Cognitive Appraisal × Affective Arousal × Conditioning History)",
              note: { en: "Core cognitive-behavioral and affective interaction equation.", hi: "संज्ञानात्मक मूल्यांकन और भावनात्मक उत्तेजना का आधारभूत समीकरण।" }
            },
            pillars: [
              {
                title: { en: "1. Cognitive Biases & Heuristics", hi: "१. संज्ञानात्मक पूर्वाग्रह" },
                body: { en: "Confirmation bias, availability heuristic, and loss aversion evolved as metabolically cheap shortcuts—useful for survival, hazardous for rigorous truth-seeking.", hi: "पुष्टि पूर्वाग्रह और हानि-विमुखता ऊर्जा बचाने के विकासवादी शॉर्टकट हैं—जो जीवित रहने में सहायक पर सत्य-अन्वेषण में बाधक हैं।" }
              },
              {
                title: { en: "2. Neuroplasticity & Habit Loops", hi: "२. न्यूरोप्लास्टिसिटी एवं आदत चक्र" },
                body: { en: "Hebb's law ('neurons that fire together wire together') explains how repeated cue-routine-reward loops myelinate neural pathways.", hi: "हेब्ब के नियम के अनुसार बार-बार दोहराए गए विचार और व्यवहार तंत्रिका मार्गों को स्थायी बनाते हैं।" }
              }
            ],
            inquiry: {
              q: { en: "Why do humans feel losses roughly twice as intensely as equivalent gains?", hi: "मनुष्य समान लाभ की तुलना में हानि को लगभग दोगुनी तीव्रता से क्यों महसूस करते हैं?" },
              options: [
                { en: "Prospect Theory's asymmetric value function (loss aversion)", hi: "प्रॉस्पेक्ट थ्योरी का असममित मूल्य फलन (हानि-विमुखता)" },
                { en: "Because mathematical subtraction is slower than addition", hi: "क्योंकि गणितीय घटाव जोड़ की तुलना में धीमा होता है" }
              ],
              answer: 0,
              rationale: { en: "Kahneman & Tversky demonstrated that the psychological value curve is steeper for losses than gains relative to a reference point.", hi: "कानमैन और ट्वेर्स्की ने सिद्ध किया कि संदर्भ बिंदु के सापेक्ष हानि का मनोवैज्ञानिक वक्र लाभ की तुलना में अधिक तीव्र होता है।" }
            }
          },
          master: {
            thesis: {
              en: "Beyond surface cognition, depth psychology (Jung) frames the psyche as a self-regulating compensatory system seeking Individuation—integrating Persona, Shadow, Anima/Animus, and the Self archetype. In contemporary cognitive neuroscience, perception itself is modeled as 'controlled hallucination': top-down generative predictions constantly corrected by bottom-up prediction errors.",
              hi: "सतही संज्ञान से परे, गहन मनोविज्ञान (कार्ल युंग) मन को 'व्यक्तित्व-एकीकरण' (Individuation) की ओर प्रवृत्त स्व-नियंत्रित तंत्र मानता है—जहाँ मुखौटा (Persona), छाया (Shadow) और स्व (Self) का समन्वय होता है। आधुनिक तंत्रिका विज्ञान में प्रत्यक्ष ज्ञान को 'नियंत्रित मतिभ्रम' माना जाता है जहाँ मस्तिष्क पूर्वानुमान त्रुटियों को सुधारता है।"
            },
            formula: {
              expr: "Percept_{t} = Prior_{top-down} + K · (Sensory_{bottom-up} − Prediction_{t})",
              note: { en: "Precision-weighted Kalman/Predictive Coding update in hierarchical cortex.", hi: "पदानुक्रमित प्रांतस्था में प्रिडिक्टिव कोडिंग त्रुटि-सुधार समीकरण।" }
            },
            pillars: [
              {
                title: { en: "1. The Jungian Shadow & Projection", hi: "१. युंग की छाया एवं प्रक्षेपण" },
                body: { en: "Disowned traits do not vanish; they operate autonomously in the unconscious and are projected onto adversaries until consciously integrated.", hi: "दमित प्रवृत्तियाँ समाप्त नहीं होतीं; वे अचेतन से संचालित होकर दूसरों पर प्रक्षेपित होती हैं जब तक उन्हें सचेत रूप से आत्मसात न किया जाए।" }
              },
              {
                title: { en: "2. Polyvagal & Somatic Trauma Encoding", hi: "२. पॉलीवेगल सिद्धांत व दैहिक आघात" },
                body: { en: "Traumatic memories are often encoded subcortically in somatic-autonomic state space rather than hippocampal episodic timelines, requiring bottom-up interoceptive reconsolidation.", hi: "आघात की स्मृतियाँ केवल तार्किक स्मृति में नहीं बल्कि स्वायत्त तंत्रिका व देह की अवस्था में संचित होती हैं।" }
              }
            ],
            inquiry: {
              q: { en: "In hierarchical predictive coding, what determines whether a sensory surprise updates a core belief?", hi: "प्रिडिक्टिव कोडिंग में यह कौन तय करता है कि संवेदी आश्चर्य किसी गहरी मान्यता को बदलेगा या नहीं?" },
              options: [
                { en: "Precision-weighting (inverse variance / attentional gain on prediction error)", hi: "प्रिसिजन-वेटिंग (त्रुटि संकेत पर ध्यान व विश्वसनीयता का भार)" },
                { en: "Absolute loudness of the external stimulus only", hi: "केवल बाह्य ध्वनि की भौतिक तीव्रता" }
              ],
              answer: 0,
              rationale: { en: "Neuromodulators (dopamine, acetylcholine) encode precision; high precision on sensory error forces belief updating, while rigid high-precision priors suppress evidence.", hi: "न्यूरोमॉड्यूलेटर त्रुटि की सटीकता (Precision) तय करते हैं; उच्च प्रिसिजन से मान्यताएँ अद्यतन होती हैं।" }
            }
          },
          phd: {
            thesis: {
              en: "At the PhD research frontier, computational psychiatry models psychopathology (depression, psychosis, OCD) as aberrant precision-weighting across cortical hierarchies—either hyper-precise priors drowning out sensory reality or noisy priors failing to bind world models. Simultaneously, memory reconsolidation research proves retrieved engrams enter a transient protein-synthesis-dependent labile window (6h), allowing structural emotional erasure without forgetting declarative facts.",
              hi: "पीएचडी शोध स्तर पर 'कम्प्यूटेशनल साइकियाट्री' मानसिक विकारों को प्रांतस्था पदानुक्रम में दोषपूर्ण प्रिसिजन-वेटिंग के रूप में देखती है। वहीं स्मृति पुनर्समेकन (Memory Reconsolidation) शोध सिद्ध करता है कि पुनः स्मरण के समय एन्ग्राम अस्थायी रूप से लचीले (labile) हो जाते हैं, जिससे तथ्यात्मक स्मृति को नष्ट किए बिना भावनात्मक भार को मिटाया जा सकता है।"
            },
            formula: {
              expr: "Δμ ∝ Π_ε · ε − Π_p · (μ − μ_0)   |   Allostatic Load = ∑_t ||σ_autonomic(t) − σ_homeostatic||²",
              note: { en: "Precision-weighted belief dynamics & cumulative allostatic wear across HPA/immune axes.", hi: "प्रिसिजन-भारित विश्वास गतिकी तथा संचयी एलोस्टैटिक भार।" }
            },
            pillars: [
              {
                title: { en: "1. Computational Phenotyping of Delusion & Depressive Attractor", hi: "१. भ्रम व अवसाद का कम्प्यूटेशनल मॉडल" },
                body: { en: "Chronic depression corresponds to an ultra-low-precision expected utility landscape ('learned helplessness prior' resisting positive reward prediction errors).", hi: "गंभीर अवसाद एक ऐसे पूर्वानुमान क्षेत्र जैसा है जहाँ सकारात्मक संकेत भी कम प्रिसिजन के कारण विश्वास को नहीं बदल पाते।" }
              },
              {
                title: { en: "2. Transgenerational Epigenetic Conditioning", hi: "२. पीढ़ी-दर-पीढ़ी एपिजेनेटिक संचरण" },
                body: { en: "Cortisol-mediated methylation of FKBP5 and glucocorticoid receptor promoters (NR3C1) demonstrates how severe stress alters stress-axis sensitivity across generations.", hi: "ग्लूकोकॉर्टिकॉइड रिसेप्टर जीन (NR3C1) का मिथाइलेशन दर्शाता है कि गंभीर तनाव आने वाली पीढ़ियों की संवेदनशीलता बदल सकता है।" }
              }
            ],
            inquiry: {
              q: { en: "Why does memory reconsolidation require a 'mismatch / prediction error' during retrieval?", hi: "स्मृति पुनर्समेकन के लिए स्मरण के दौरान 'पूर्वानुमान त्रुटि' (Mismatch) क्यों आवश्यक होती है?" },
              options: [
                { en: "Without prediction error, the brain merely reinforces the existing engram rather than destabilizing AMPA/NMDA synapses for updating.", hi: "त्रुटि के बिना मस्तिष्क पुरानी स्मृति को अस्थिर कर अद्यतन करने के बजाय उसे और दृढ़ कर देता है।" },
                { en: "Because protein synthesis only occurs during REM sleep.", hi: "क्योंकि प्रोटीन संश्लेषण केवल REM निद्रा में होता है।" }
              ],
              answer: 0,
              rationale: { en: "Nader & Schiller's reconsolidation boundary conditions show that only a novel mismatch triggers destabilization (ubiquitination) allowing synaptic rewriting.", hi: "नेडर के प्रयोग दर्शाते हैं कि केवल पूर्वानुमान-त्रुटि होने पर ही सिनैप्टिक एन्ग्राम अस्थिर होकर नए संशोधन के लिए खुलता है।" }
            }
          }
        }
      },

      {
        id: "philosophy",
        realm: "mind",
        glyph: "Φ",
        colorVar: "--chart-3",
        orbitRing: 0,
        angle: 3.3,
        labType: "mind-layers",
        title: { en: "Philosophy & Metaphysics", hi: "दर्शनशास्त्र एवं तत्वमीमांसा" },
        subtitle: { en: "Epistemology, Advaita, Shunyata & Philosophy of Mind", hi: "प्रमाण-मीमांसा, अद्वैत वेदांत, शून्यता व चेतना दर्शन" },
        essence: {
          en: "Questioning the foundations of being, knowing, logic, and consciousness.",
          hi: "अस्तित्व, ज्ञान-मीमांसा, तर्क और चेतना की अंतिम नींव का अन्वेषण।"
        },
        connections: [
          { targetId: "ancient", bridge: { en: "Upanishadic Tat Tvam Asi & Buddhist Madhyamaka dialectics", hi: "उपनिषद का 'तत्त्वमसि' और नागार्जुन का माध्यमक द्वंद्व" } },
          { targetId: "mathematics", bridge: { en: "Frege, Russell & Gödel's boundary of formal truth", hi: "फ्रेगे, रसेल और गोडेल द्वारा औपचारिक सत्य की सीमा" } },
          { targetId: "quantum", bridge: { en: "Rovelli's Relational QM resonates with Pratityasamutpada", hi: "रोवेली का रिलेशनल क्वांटम और प्रतीत्यसमुत्पाद" } }
        ],
        levels: {
          student: {
            thesis: {
              en: "Philosophy examines the unstated assumptions behind every science: Epistemology asks 'how do we justify knowledge?' (Pramana-Shastra in India: perception, inference, testimony), Ontology asks 'what fundamentally exists?', and Ethics investigates objective moral value beyond mere convention.",
              hi: "दर्शनशास्त्र हर विज्ञान के पीछे छिपी मूल मान्यताओं की जाँच करता है: ज्ञान-मीमांसा (प्रमाण-शास्त्र: प्रत्यक्ष, अनुमान, शब्द) पूछता है 'हम सत्य कैसे जानें?'; सत्तामीमांसा पूछता है 'मूलतः क्या अस्तित्व में है?'; तथा नीतिशास्त्र नैतिक मूल्यों की तार्किक नींव खोजता है।"
            },
            formula: {
              expr: "Knowledge (Pramā) = Valid Cognition (Yathārtha-Anubhava) via Pramāṇa",
              note: { en: "Nyaya epistemic criterion vs. Justified True Belief (and Gettier limits).", hi: "न्याय दर्शन का यथार्थ-अनुभव बनाम पाश्चात्य न्यायसंगत सत्य विश्वास।" }
            },
            pillars: [
              {
                title: { en: "1. Six Pramanas of Indian Epistemology", hi: "१. भारतीय ज्ञान-मीमांसा के षट्-प्रमाण" },
                body: { en: "Pratyaksha (perception), Anumana (inference), Upamana (analogy), Arthapatti (postulation), Anupalabdhi (non-apprehension), and Shabda (reliable testimony).", hi: "प्रत्यक्ष, अनुमान, उपमान, अर्थापत्ति, अनुपलब्धि और शब्द—ज्ञान प्राप्ति के छह सूक्ष्म तार्किक साधन।" }
              },
              {
                title: { en: "2. Rationalism vs. Empiricism", hi: "२. बुद्धिवाद बनाम अनुभववाद" },
                body: { en: "Descartes and Leibniz grounded certainty in innate reason; Locke and Hume argued all concepts trace to sensory impressions—until Kant synthesized both.", hi: "डेकार्ट ने तर्क को आधार माना और ह्यूम ने अनुभव को; कांट ने दोनों का संश्लेषण किया।" }
              }
            ],
            inquiry: {
              q: { en: "What did Edmund Gettier prove about the classical definition 'Knowledge = Justified True Belief'?", hi: "एडमंड गेटियर ने 'ज्ञान = न्यायसंगत सत्य विश्वास' की पारंपरिक परिभाषा के बारे में क्या सिद्ध किया?" },
              options: [
                { en: "A belief can be both true and justified purely by epistemic luck, hence insufficient for true knowledge.", hi: "कोई विश्वास संयोगवश सत्य और न्यायसंगत हो सकता है, अतः यह पूर्ण ज्ञान के लिए अपर्याप्त है।" },
                { en: "That true beliefs can never be justified.", hi: "कि सत्य विश्वास कभी न्यायसंगत नहीं हो सकते।" }
              ],
              answer: 0,
              rationale: { en: "Gettier counterexamples exposed epistemic luck, catalyzing reliabilism, virtue epistemology, and Indian Nyaya's causal-tracking pramana theories.", hi: "गेटियर के प्रति-उदाहरणों ने संयोग की समस्या उजागर की, जिससे रिलायबिलिज्म और न्याय-प्रमाण जैसी कारण-आधारित परिभाषाएँ विकसित हुईं।" }
            }
          },
          master: {
            thesis: {
              en: "Kant's Copernican Revolution showed space, time, and causality are a priori structures of cognition (phenomena) rather than things-in-themselves (noumena). Parallelly, Shankara's Advaita Vedanta distinguishes Paramarthika (absolute non-dual Brahman) from Vyavaharika (transactional reality), while Nagarjuna's Madhyamaka demonstrates via the Tetralemma (Catuskoti) that all phenomena lack independent essence (Svabhava) and exist solely through dependent origination (Pratityasamutpada).",
              hi: "कांट की 'कोपर्निकन क्रांति' ने दर्शाया कि देश, काल और कारणता वस्तु-स्वयं (Noumena) के बजाय हमारी संज्ञान-संरचना (Phenomena) के गुण हैं। इसी समानांतर, शंकराचार्य का अद्वैत वेदांत पारमार्थिक और व्यावहारिक सत्य का भेद करता है, और नागार्जुन का माध्यमक शून्यवाद 'चतुष्कोटि' तर्क से सिद्ध करता है कि कोई भी वस्तु स्वतंत्र स्वभाव से शून्य और 'प्रतीत्यसमुत्पाद' से आबद्ध है।"
            },
            formula: {
              expr: "Catuṣkoṭi: ¬(P) ∧ ¬(¬P) ∧ ¬(P ∧ ¬P) ∧ ¬(¬(P ∨ ¬P))   ⇒   Śūnyatā",
              note: { en: "Nagarjuna's four-cornered negation dismantling essentialist ontology.", hi: "नागार्जुन की चतुष्कोटि निषेध प्रणाली जो स्वाभाविक सत्ता का खंडन करती है।" }
            },
            pillars: [
              {
                title: { en: "1. Kantian Synthetic A Priori", hi: "१. कांट का संश्लेषात्मक प्रागनुभविक ज्ञान" },
                body: { en: "How is pure mathematics and physics universally necessary yet informative about experience? Because cognition actively formats experience through spatial-temporal intuitions and 12 categories.", hi: "गणित और भौतिकी अनुभव से पहले होकर भी यथार्थ पर लागू होते हैं क्योंकि संज्ञान देश-काल के सांचे में ही अनुभव ग्रहण करता है।" }
              },
              {
                title: { en: "2. Advaita Adhyasa (Superimposition)", hi: "२. अद्वैत का अध्यास सिद्धांत" },
                body: { en: "Just as a rope is misperceived as a snake in twilight, finite multiplicity is superimposed onto non-dual consciousness (Sat-Chit-Ananda) through Avidya.", hi: "जिस प्रकार अंधेरे में रस्सी पर सर्प का भ्रम होता है, उसी प्रकार अविद्या के कारण अद्वैत चेतना पर द्वैत जगत का अध्यास प्रतीत होता है।" }
              }
            ],
            inquiry: {
              q: { en: "In Nagarjuna's Mūlamadhyamakakārikā, what does 'Śūnyatā' (Emptiness) strictly signify?", hi: "नागार्जुन के मूलमध्यमककारिका में 'शून्यता' का सटीक दार्शनिक अर्थ क्या है?" },
              options: [
                { en: "Absence of intrinsic independent essence (niḥsvabhāva), synonymous with dependent co-arising.", hi: "स्वतंत्र निज-स्वभाव का अभाव, जो प्रतीत्यसमुत्पाद का ही पर्याय है—न कि शून्यवादी नास्तिकता।" },
                { en: "Total physical non-existence or nihilistic void.", hi: "संपूर्ण भौतिक विनाश या नितांत अभाव।" }
              ],
              answer: 0,
              rationale: { en: "Nagarjuna explicitly rejects nihilism (ucchedavada): emptiness means relational interdependence, which makes phenomena and change possible.", hi: "नागार्जुन उच्छेदवाद का खंडन करते हैं: शून्यता का अर्थ पारस्परिक निर्भरता है, जिसके कारण ही जगत का परिवर्तन संभव होता है।" }
            }
          },
          phd: {
            thesis: {
              en: "At the PhD horizon, David Chalmers' Hard Problem of Consciousness—why physical information processing is accompanied by qualitative felt experience (qualia)—confronts the Meta-Problem (why do we judge there to be a hard problem?) and bifurcates modern metaphysics into Physicalism, Panpsychism (Russellian monism where intrinsic nature of matter is proto-phenomenal), Cosmopsychism, and Analytic Idealism (Kastrup). Notably, Kashmir Shaivism's Pratyabhijna (Abhinavagupta) resolves the mind-matter split via Svatantrya: matter is consciousness contracted through self-limiting Vimarsa.",
              hi: "पीएचडी स्तर पर चामर्स की 'चेतना की कठिन समस्या' (भौतिक प्रक्रिया के साथ अनुभूति/क्वालिया क्यों उत्पन्न होती है?) आधुनिक तत्वमीमांसा को भौतिकवाद, सर्वचेतनवाद (Panpsychism), और विश्लेषणात्मक प्रत्ययवाद में विभाजित करती है। कश्मीर शैव दर्शन का प्रत्यभिज्ञा संप्रदाय (अभिनवगुप्त) 'स्वातंत्र्य' और 'विमर्श' के द्वारा इस द्वैत का समाधान करता है: जड़ पदार्थ चेतना का ही संकुचित रूप है।"
            },
            formula: {
              expr: "Prakāśa (Luminosity) ⊗ Vimarśa (Self-Reflexivity) ≡ Spanda (Dynamic Pulse of Being)",
              note: { en: "Abhinavagupta's Trika metaphysics vs. Russellian Monism's categorical-disposition bridge.", hi: "अभिनवगुप्त का प्रकाश-विमर्श द्वंद्वातीत तत्व तथा रसेलियन अद्वैतवाद।" }
            },
            pillars: [
              {
                title: { en: "1. Conceivability Argument & Zombie Worlds", hi: "१. दार्शनिक ज़ॉम्बी एवं बोधगम्यता तर्क" },
                body: { en: "If a microphysically identical universe without qualia (P ∧ ¬Q) is coherently conceivable and conceivability entails metaphysical possibility, reductive physicalism fails.", hi: "यदि भौतिक रूप से समरूप किंतु अनुभूति-विहीन जगत की तार्किक कल्पना संभव है, तो विशुद्ध अपचयनवादी भौतिकवाद अधूरा सिद्ध होता है।" }
              },
              {
                title: { en: "2. Structural Realism & Ontic Relations", hi: "२. ऑन्टिक स्ट्रक्चरल रियलिज्म (OSR)" },
                body: { en: "Inspired by QFT and symmetry groups, Ladyman & Ross argue relations are ontologically primary while 'objects' are merely invariant nodes—converging strikingly with Buddhist relationalism.", hi: "क्वांटम क्षेत्र सिद्धांत से प्रेरित OSR मानता है कि स्वतंत्र 'वस्तुओं' के बजाय गणितीय संबंध ही मूल वास्तविकता हैं।" }
              }
            ],
            inquiry: {
              q: { en: "How does Russellian Monism attempt to dissolve both the Hard Problem and the Causal Exclusion problem?", hi: "रसेलियन अद्वैतवाद 'कठिन समस्या' और 'कारण-बहिष्करण' दोनों का समाधान कैसे करता है?" },
              options: [
                { en: "By proposing physics describes only extrinsic dispositional relations, while consciousness constitutes matter's intrinsic categorical ground.", hi: "भौतिकी केवल बाह्य संबंधों का वर्णन करती है, जबकि चेतना पदार्थ की आंतरिक तात्विक प्रकृति (intrinsic ground) है।" },
                { en: "By denying that physics or causal laws exist at all.", hi: "भौतिकी और कारण-कार्य नियम के अस्तित्व को पूरी तरह नकार कर।" }
              ],
              answer: 0,
              rationale: { en: "Physics specifies what mass/charge do (relations), leaving intrinsic categorical properties open to be phenomenal or proto-phenomenal.", hi: "भौतिकी यह बताती है कि द्रव्यमान या आवेश क्या करते हैं, जबकि उनका आंतरिक स्वरूप अनुभूतिमय (phenomenal) हो सकता है।" }
            }
          }
        }
      },

      {
        id: "ancient",
        realm: "mind",
        glyph: "◈",
        colorVar: "--chart-4",
        orbitRing: 0,
        angle: 4.85,
        labType: "khagol-astrolabe",
        title: { en: "Ancient Knowledge Systems", hi: "प्राचीन ज्ञान एवं गुप्त परंपराएँ" },
        subtitle: { en: "Samkhya, Vaisheshika, Hermeticism, Nalanda & Archaeoastronomy", hi: "सांख्य, वैशेषिक, नालंदा, हर्मेटिक दर्शन व पुरातत्व-खगोल" },
        essence: {
          en: "Deciphering prehistoric observatories, proto-physics, and initiatory wisdom.",
          hi: "प्रागैतिहासिक वेधशालाओं, प्राचीन परमाणु-वाद और गुप्त प्रज्ञा का पुनरावलोकन।"
        },
        connections: [
          { targetId: "khagolshastra", bridge: { en: "Vedic Nakshatra alignments & megalithic solstice markers", hi: "वैदिक नक्षत्र संरेखण और शिला-कालीन वेधशालाएँ" } },
          { targetId: "siddhanta", bridge: { en: "Sulba Sutras geometry (Baudhayana) → Siddhantic algebra", hi: "शुल्ब सूत्र ज्यामिति से सिद्धान्त बीजगणित तक" } },
          { targetId: "chemistry", bridge: { en: "Rasashastra alchemy, mercury purification & Wootz steel metallurgy", hi: "रसशास्त्र, पारा शोधन और वूट्ज़ इस्पात धातुकर्म" } }
        ],
        levels: {
          student: {
            thesis: {
              en: "Ancient knowledge was neither superstition nor primitive guesswork; civilizations encoded astronomical calendars in architecture (Stonehenge, Newgrange, Konark, Jantar Mantar), formalized geometric altar transformations in the Sulba Sutras (800 BCE), and developed systematic logic and atomism millennia before modern instrumentation.",
              hi: "प्राचीन ज्ञान केवल अंधविश्वास नहीं था; प्राचीन सभ्यताओं ने स्थापत्य में खगोलीय पंचांग पिरोए (कोणार्क, स्टोनहेंज), शुल्ब सूत्रों (८०० ईसा पूर्व) में ज्यामितीय प्रमेय लिखे और आधुनिक यंत्रों से सहस्राब्दियों पहले तर्कशास्त्र व परमाणु-सिद्धांत विकसित किए।"
            },
            formula: {
              expr: "Baudhāyana Śulbasūtra (c. 800 BCE): d² = a² + b²  &  √2 ≈ 1 + 1/3 + 1/(3·4) − 1/(3·4·34)",
              note: { en: "Diagonal theorem & high-precision rational approximation of √2 (1.4142156...).", hi: "बौधायन प्रमेय और √2 का अत्यंत सटीक मान (पाँच दशमलव स्थान तक शुद्ध)।" }
            },
            pillars: [
              {
                title: { en: "1. Samkhya 25 Tattvas", hi: "१. सांख्य के २५ तत्व" },
                body: { en: "A rigorous dual-aspect evolutionary taxonomy from Purusha (pure witness) and Prakriti (primordial potentiality in three Gunas: Sattva, Rajas, Tamas) down to gross elements.", hi: "पुरुष (शुद्ध साक्षी) और प्रकृति (सत्व, रजस, तमस त्रिगुण) से बुद्धि, अहंकार और पंचमहाभूतों के क्रमिक विकास का वैज्ञानिक वर्गीकरण।" }
              },
              {
                title: { en: "2. Takshashila & Nalanda Traditions", hi: "२. तक्षशिला व नालंदा की शास्त्रार्थ परंपरा" },
                body: { en: "Ancient residential universities practiced strict public disputation (Vada-Vidhi), falsifying hypotheses through five-membered syllogisms.", hi: "इन महाविहारों में पंचावयव न्याय-वाक्यों के माध्यम से सार्वजनिक शास्त्रार्थ द्वारा सिद्धांतों की कठोर परीक्षा की जाती थी।" }
              }
            ],
            inquiry: {
              q: { en: "How accurate was the Baudhayana Sulba Sutra's rational approximation for √2?", hi: "बौधायन शुल्ब सूत्र में दिया गया √2 का मान कितना सटीक था?" },
              options: [
                { en: "Accurate to 5 decimal places (1.4142156 vs. true 1.4142135)", hi: "दशमलव के ५ स्थानों तक शुद्ध (1.4142156 बनाम 1.4142135)" },
                { en: "Only accurate to the nearest whole integer (1)", hi: "केवल निकटतम पूर्णांक १ तक सीमित" }
              ],
              answer: 0,
              rationale: { en: "1 + 1/3 + 1/12 - 1/408 = 577/408 ≈ 1.414215686, an extraordinary geometric-series construction for Vedic altar scaling.", hi: "577/408 का मान 1.414215686 है जो वेदियों के क्षेत्रफल को दोगुना करने हेतु निर्मित हुआ था।" }
            }
          },
          master: {
            thesis: {
              en: "Kanada's Vaisheshika Sutra articulated an ontological atomism (Paramanu) governed by six categories (Padarthas): Dravya (substance), Guna (quality), Karma (motion), Samanya (universality), Vishesha (particularity), and Samavaya (inherence). Meanwhile, Patanjali's Rasashastra & Nagarjuna's Rasaratnakara pioneered zinc distillation (Zawar mines, Rajasthan—world's earliest industrial zinc metallurgy) and Wootz crucible steel rich in carbon nanotubes.",
              hi: "कणाद के वैशेषिक सूत्र ने छह पदार्थों (द्रव्य, गुण, कर्म, सामान्य, विशेष, समवाय) पर आधारित परमाणु-वाद की नींव रखी। इसी प्रकार राजस्थान की जावर खदानों में विश्व की प्राचीनतम ऊर्ध्वपातन जस्ता (Zinc) भट्ठियाँ और 'वूट्ज़' इस्पात (जिसमें आधुनिक सूक्ष्मदर्शी से कार्बन नैनोट्यूब पाए गए) प्राचीन रसायन-धातुकर्म की पराकाष्ठा थे।"
            },
            formula: {
              expr: "Vaiśeṣika: Paramāṇu (Indivisible) → Dvyaṇuka (Diatomic) → Tryaṇuka (Triatomic, First Perceptible)",
              note: { en: "Kanada's hierarchical aggregation & theory of chemical change via heat (Pīlupāka vs. Piṭharapāka).", hi: "कणाद का परमाणु-संयोजन और ऊष्मा द्वारा रासायनिक परिवर्तन (पीलुपाक बनाम पिठरपाक)।" }
            },
            pillars: [
              {
                title: { en: "1. Nyaya-Vaisheshika Motion & Impetus (Vega)", hi: "१. न्याय-वैशेषिक का 'वेग' (इम्पेटस) सिद्धांत" },
                body: { en: "Prashastapada (6th c. CE) described Vega (momentum/impetus) as a Sanskara preserving rectilinear motion until counteracted by obstacle or gravity (Gurutva)—anticipating inertial mechanics.", hi: "प्रशस्तपाद भाष्य में 'वेग' को एक ऐसा संस्कार बताया गया है जो अवरोध या गुरुत्व के बिना पिंड को गतिमान रखता है।" }
              },
              {
                title: { en: "2. Hermetic & Alexandrian Esotericism", hi: "२. हर्मेटिक व सिकंदरिया की गूढ़ विद्या" },
                body: { en: "The Corpus Hermeticum and Emerald Tablet ('As above, so below') encoded microcosm–macrocosm correspondence, paralleling Upanishadic 'Yatha pinde tatha brahmande'.", hi: "'यथा पिण्डे तथा ब्रह्माण्डे' और हर्मेटिक 'As above, so below' सूक्ष्म व विराट जगत की समरूपता दर्शाते हैं।" }
              }
            ],
            inquiry: {
              q: { en: "In Vaisheshika natural philosophy, what is the debate between 'Pīlupāka' and 'Piṭharapāka' about?", hi: "वैशेषिक और न्याय दर्शन में 'पीलुपाक' और 'पिठरपाक' का विवाद किस विषय से संबंधित है?" },
              options: [
                { en: "Whether heat transforms matter at the atomic level (disintegrating & recombining bonds) or at the macroscopic body level.", hi: "क्या ऊष्मा पदार्थ में परिवर्तन परमाणु स्तर पर बंधन तोड़कर करती है या समग्र स्थूल पिंड के स्तर पर।" },
                { en: "How to calculate lunar eclipses.", hi: "चंद्र ग्रहण की गणना की विधि से।" }
              ],
              answer: 0,
              rationale: { en: "Vaisheshika (Pilupaka) argued firing clay pots breaks atomic bonds and forms new compounds via heat, whereas Nyaya (Pitharapaka) argued the macroscopic structure retains identity while qualities shift.", hi: "वैशेषिक (पीलुपाक) मानता है कि अग्नि परमाणु स्तर पर विघटन-पुनर्गठन करती है, जो आधुनिक रासायनिक अभिक्रिया के निकट है।" }
            }
          },
          phd: {
            thesis: {
              en: "Advanced philological and archaeoastronomical scholarship cross-dates ancient strata through axial precession (72 years/degree): the Shatapatha Brahmana's statement 'Krittikāḥ prācyā diśo na cyavante' ('The Pleiades do not swerve from due East') encodes a vernal/equinoctial observational epoch around ~2300–2900 BCE. Equally, Paninian formal grammar (Ashtadhyayi, ~5th c. BCE) constitutes a generative meta-language using context-sensitive rewrite rules, recursion, and zero-morphemes (Lopa) isomorphic to Chomsky-Backus-Naur form.",
              hi: "उच्च शोध एवं पुरातत्व-खगोलशास्त्र अयन-गति (७२ वर्ष/अंश) से प्राचीन ग्रंथों का काल निर्धारण करता है: शतपथ ब्राह्मण का वाक्य 'कृत्तिकाः प्राच्या दिशो न च्यवन्ते' (कृत्तिका नक्षत्र ठीक पूर्व में उदित होते हैं) ~२३००–२९०० ईसा पूर्व के खगोलीय युग को अंकित करता है। वहीं पाणिनि की अष्टाध्यायी बैकस-नौर रूप (BNF) के समतुल्य एक पूर्ण पुनरावर्ती (Recursive) औपचारिक व्याकरण प्रणाली है।"
            },
            formula: {
              expr: "Pāṇini Aṣṭādhyāyī: Sūtra Rules (Vidhi) + Metarules (Paribhāṣā) + Zero-Marker (Lopa = ∅)",
              note: { en: "Earliest known Turing-expressive generative formal system in human history.", hi: "मानव इतिहास की प्राचीनतम औपचारिक पुनरावर्ती नियम-प्रणाली।" }
            },
            pillars: [
              {
                title: { en: "1. Precessional Archaeoastronomy & Vedanga Jyotisha", hi: "१. अयन-आधारित काल-गणना व वेदांग ज्योतिष" },
                body: { en: "Lagadha's Vedanga Jyotisha places winter solstice at Dhanishtha (Beta Delphini), placing its observational baseline around 1400–1200 BCE via rigorous spherical-trigonometric precession back-calculation.", hi: "लगध के वेदांग ज्योतिष में उत्तरायण धनिष्ठा नक्षत्र पर वर्णित है, जो अयन-गणना से ~१४००–१२०० ईसा पूर्व की स्थिति दर्शाता है।" }
              },
              {
                title: { en: "2. Apoha & Navya-Nyaya Quantificational Logic", hi: "२. अपोह सिद्धांत व नव्य-न्याय का सटीक तर्कशास्त्र" },
                body: { en: "Gangesha (14th c.) and Raghunatha Shiromani developed an intensional relational logic (Avacchedakata / limitor theory) analyzing nested quantifiers and negation scopes centuries before Frege.", hi: "गंगेश उपाध्याय और रघुनाथ शिरोमणि ने 'अवच्छेदकता' तकनीक से अत्यंत सूक्ष्म संबंधात्मक तर्कशास्त्र विकसित किया।" }
              }
            ],
            inquiry: {
              q: { en: "Why do computational linguists compare Panini's Maheshvara Sutras (Pratyahara) to modern data compression?", hi: "कम्प्यूटेशनल भाषाविद् पाणिनि के माहेश्वर सूत्रों (प्रत्याहार) की तुलना आधुनिक डेटा संपीड़न से क्यों करते हैं?" },
              options: [
                { en: "Ordering phonemes so natural phonological classes form contiguous intervals allows a 2-character code (Pratyahara) to denote entire sets.", hi: "ध्वनियों को इस क्रम में सजाया गया कि दो अक्षरों का प्रत्याहार पूरे ध्वनि-वर्ग को न्यूनतम बिट्स में व्यक्त कर सके।" },
                { en: "Because Sanskrit texts were stored on binary punch cards.", hi: "क्योंकि संस्कृत ग्रंथ बाइनरी पंच कार्ड पर लिखे जाते थे।" }
              ],
              answer: 0,
              rationale: { en: "The 14 Shiva Sutras solve a minimal-length linear ordering problem over phoneme subsets, achieving optimal formal compression.", hi: "१४ माहेश्वर सूत्र ध्वनि-समुच्चयों के न्यूनतम-लंबाई अनुक्रमण की गणितीय समस्या का इष्टतम समाधान हैं।" }
            }
          }
        }
      },

      {
        id: "science",
        realm: "law",
        glyph: "⚛",
        colorVar: "--chart-5",
        orbitRing: 1,
        angle: 0.4,
        labType: "math-symmetry",
        title: { en: "Science & Complexity Epistemology", hi: "विज्ञान, प्रणाली-चिंतन व जटिलता" },
        subtitle: { en: "Falsifiability, Emergence, Information & Complex Systems", hi: "असत्यपनीयता, उद्भव (Emergence) व सूचना सिद्धांत" },
        essence: {
          en: "How systematic doubt, error bars, and emergent laws decode nature.",
          hi: "कैसे वैज्ञानिक संशय, त्रुटि-सीमा और उद्भव के नियम प्रकृति का रहस्य खोलते हैं।"
        },
        connections: [
          { targetId: "philosophy", bridge: { en: "Popper, Kuhn & Lakatos on how paradigms evolve", hi: "पॉपर व कुहन द्वारा वैज्ञानिक प्रतिमानों के परिवर्तन का विश्लेषण" } },
          { targetId: "quantum", bridge: { en: "Landauer's Principle links information entropy to thermodynamics", hi: "लैन्डाउअर सिद्धांत सूचना को ऊष्मागतिकी से जोड़ता है" } }
        ],
        levels: {
          student: {
            thesis: {
              en: "Science is not a catalog of fixed facts; it is an error-correcting engine. A hypothesis becomes scientific only when it makes risky, testable predictions that could prove it wrong (falsifiability), backed by controlled experiments, statistical significance, and independent replication.",
              hi: "विज्ञान रटे हुए तथ्यों का संग्रह नहीं, बल्कि त्रुटि-सुधारक प्रणाली है। कोई परिकल्पना तभी वैज्ञानिक होती है जब वह ऐसे परीक्षण योग्य पूर्वानुमान करे जो उसे गलत भी सिद्ध कर सकें (Falsifiability), और स्वतंत्र प्रयोगों से दोहराई जा सके।"
            },
            formula: {
              expr: "P(H|E) = [P(E|H) · P(H)] / P(E)   (Bayesian Scientific Updating)",
              note: { en: "Posterior confidence updates strictly in proportion to likelihood ratio of new evidence.", hi: "नए प्रमाणों के आधार पर सिद्धांत की विश्वसनीयता का बेजियन अद्यतन।" }
            },
            pillars: [
              {
                title: { en: "1. Correlation vs. Causal Inference", hi: "१. सहसंबंध बनाम कारण-कार्य" },
                body: { en: "Two variables rising together may share a hidden confounder; randomized controlled trials and causal DAGs isolate true interventions.", hi: "दो घटनाओं का साथ होना कारण नहीं; नियंत्रित प्रयोग व कारण-आरेख (DAG) वास्तविक कारण को अलग करते हैं।" }
              },
              {
                title: { en: "2. Error Bars & Effect Size", hi: "२. त्रुटि-सीमा व प्रभाव आकार" },
                body: { en: "Mature science reports confidence intervals and effect magnitudes rather than binary 'proven/disproven' headlines.", hi: "परिपक्व विज्ञान केवल 'हाँ/नहीं' के बजाय विश्वास अंतराल और प्रभाव के परिमाण को महत्व देता है।" }
              }
            ],
            inquiry: {
              q: { en: "According to Karl Popper, what separates empirical science from pseudoscience?", hi: "कार्ल पॉपर के अनुसार अनुभवजन्य विज्ञान को छद्म-विज्ञान से क्या अलग करता है?" },
              options: [
                { en: "Falsifiability: the theory specifies clear observations that would refute it.", hi: "असत्यपनीयता (Falsifiability): सिद्धांत स्पष्ट बताता है कि कौन सा परीक्षण उसे गलत सिद्ध करेगा।" },
                { en: "Being able to explain every possible outcome after the fact.", hi: "घटना घटने के बाद हर संभावित परिणाम की व्याख्या कर पाना।" }
              ],
              answer: 0,
              rationale: { en: "A theory that fits every imaginable outcome explains nothing; risk of refutation is the hallmark of scientific information.", hi: "जो सिद्धांत हर स्थिति में सही ठहराया जा सके, वह कोई वास्तविक भविष्यवाणी नहीं करता।" }
            }
          },
          master: {
            thesis: {
              en: "In Thomas Kuhn's structure of scientific revolutions, 'normal science' solves puzzles within a shared paradigm until anomalies accumulate into a crisis and paradigm shift (e.g., Newtonian gravity → General Relativity). At the systems level, Complexity Science reveals how simple local rules yield non-linear Emergence—phase transitions, power-law criticality, and self-organized order far from equilibrium.",
              hi: "थॉमस कुहन के अनुसार 'सामान्य विज्ञान' एक स्वीकृत प्रतिमान के भीतर कार्य करता है, जब तक विसंगतियाँ संचित होकर वैज्ञानिक क्रांति (Paradigm Shift) न ला दें। जटिलता विज्ञान दर्शाता है कि सरल स्थानीय नियमों से कैसे गैर-रैखिक 'उद्भव' (Emergence), चरण-परिवर्तन और स्व-संगठित व्यवस्था जन्म लेती है।"
            },
            formula: {
              expr: "H(X) = −∑ p(x_i) log₂ p(x_i)   |   P(s) ∝ s^{−τ}  (Scale-Free Criticality)",
              note: { en: "Shannon informational entropy & power-law scaling at critical phase transitions.", hi: "शैनन सूचना एन्ट्रॉपी और क्रांतिक बिंदुओं पर पावर-लॉ स्केलिंग।" }
            },
            pillars: [
              {
                title: { en: "1. P.W. Anderson: 'More Is Different'", hi: "१. 'मोर इज़ डिफरेंट' (उद्भववाद)" },
                body: { en: "Knowing elementary particle laws does not trivially reconstruct superconductivity, consciousness, or ecosystems; each scale exhibits broken symmetries and autonomous effective laws.", hi: "मूल कणों के नियम जान लेने मात्र से अतिचालकता या जीवन के नियम स्वतः नहीं निकलते; प्रत्येक स्तर पर नए प्रभावी नियम उभरते हैं।" }
              },
              {
                title: { en: "2. Chaos & Lyapunov Exponents", hi: "२. अराजकता (Chaos) व ल्यपुनोव घातांक" },
                body: { en: "Deterministic non-linear systems can still be fundamentally unpredictable long-term because tiny initial perturbations diverge exponentially as e^{λt}.", hi: "पूर्णतः नियतात्मक गैर-रैखिक तंत्र भी दीर्घकाल में अप्रत्याशित होते हैं क्योंकि सूक्ष्म अंतर e^{λt} की दर से बढ़ते हैं।" }
              }
            ],
            inquiry: {
              q: { en: "What does Anderson's dictum 'More Is Different' argue against?", hi: "भौतिक विज्ञानी पी.डब्ल्यू. एंडरसन का सिद्धांत 'More Is Different' किस धारणा का खंडन करता है?" },
              options: [
                { en: "Naive constructionism—the belief that higher-level sciences are merely trivial engineering of particle physics.", hi: "सरल अपचयनवाद—कि उच्च स्तर के विज्ञान केवल कण-भौतिकी के सरल अनुप्रयोग मात्र हैं।" },
                { en: "The existence of atoms and molecules.", hi: "परमाणुओं और अणुओं के अस्तित्व का।" }
              ],
              answer: 0,
              rationale: { en: "Symmetry breaking across scale generates genuinely new emergent order parameters (e.g., rigidity, superfluidity, biological fitness).", hi: "पैमाना बदलने और सममिति टूटने पर वास्तव में नए उद्भव गुण व नियम जन्म लेते हैं।" }
            }
          },
          phd: {
            thesis: {
              en: "At the epistemological frontier, Judea Pearl's Do-Calculus formalizes interventional & counterfactual causation beyond observational statistics, while Algorithmic Information Theory (Kolmogorov-Chaitin) proves no algorithmic compressor can verify whether an arbitrary system is maximally incompressible. Meanwhile, Prigogine & England's non-equilibrium dissipative adaptation links entropy production to emergent biological complexity.",
              hi: "शोध सीमा पर जूडा पर्ल का 'डू-कैलकुलस' (Do-Calculus) सांख्यिकी से आगे बढ़कर कारण-हस्तक्षेप का गणित गढ़ता है, जबकि कोलमोगोरोव जटिलता सिद्धांत सिद्ध करता है कि कोई भी एल्गोरिद्म किसी प्रणाली की अधिकतम असंपीड्यता (Randomness) प्रमाणित नहीं कर सकता। प्रिगोज़िन की अपव्ययी संरचनाएँ दिखाती हैं कि एन्ट्रॉपी प्रवाह से ही जटिल जीवन संगठित होता है।"
            },
            formula: {
              expr: "P(Y | do(X=x)) = ∑_z P(Y | X=x, Z=z) P(Z=z)   |   K(s) = min{|p| : U(p) = s}",
              note: { en: "Back-door causal identification & Kolmogorov algorithmic complexity.", hi: "डू-कैलकुलस कारण-पहचान तथा कोलमोगोरोव एल्गोरिद्मिक जटिलता।" }
            },
            pillars: [
              {
                title: { en: "1. Renormalization Group & Universality", hi: "१. पुनर्सामान्यीकरण समूह (RG) व सार्वभौमिकता" },
                body: { en: "Coarse-graining irrelevant microscopic degrees of freedom explains why wildly different materials share identical critical exponents near phase transitions.", hi: "सूक्ष्म विवरणों को औसत करने पर विभिन्न पदार्थ एक जैसे क्रांतिक घातांक दर्शाते हैं—यही प्रकृति की प्रभावी सिद्धांत संरचना है।" }
              },
              {
                title: { en: "2. Goodhart's Law & Reproducibility Dynamics", hi: "२. गुडहार्ट का नियम व शोध-प्रणाली विज्ञान" },
                body: { en: "When p-values or citation counts become optimization targets, statistical power collapses—driving modern Bayesian hierarchical meta-analysis and pre-registered replication.", hi: "जब p-मान लक्ष्य बन जाए, तो वह माप खोखला हो जाता है; इसलिए आधुनिक विज्ञान पदानुक्रमित बेजियन मॉडल अपना रहा है।" }
              }
            ],
            inquiry: {
              q: { en: "Why is Kolmogorov complexity K(s) uncomputable in general?", hi: "कोलमोगोरोव एल्गोरिद्मिक जटिलता K(s) सामान्यतः अगणनीय (Uncomputable) क्यों है?" },
              options: [
                { en: "Reducing it to Turing's Halting Problem: finding the shortest program requires knowing which shorter programs halt.", hi: "क्योंकि यह ट्यूरिंग की हॉल्टिंग समस्या के समतुल्य है—सबसे छोटा प्रोग्राम खोजने हेतु जानना होगा कि कौन से प्रोग्राम रुकते हैं।" },
                { en: "Because computers only use hexadecimal.", hi: "क्योंकि कंप्यूटर केवल हेक्साडेसिमल उपयोग करते हैं।" }
              ],
              answer: 0,
              rationale: { en: "Chaitin's incompleteness theorem proves there is an upper bound on how much complexity any consistent axiomatic system can prove.", hi: "चैतिन का अपूर्णता प्रमेय दर्शाता है कि कोई भी सुसंगत अभिगृहीत प्रणाली एक सीमा से अधिक जटिलता सिद्ध नहीं कर सकती।" }
            }
          }
        }
      },

      {
        id: "quantum",
        realm: "law",
        glyph: "ψ",
        colorVar: "--chart-6",
        orbitRing: 1,
        angle: 1.65,
        labType: "quantum-wave",
        title: { en: "Quantum Mechanics & QFT", hi: "क्वांटम यांत्रिकी एवं क्षेत्र सिद्धांत" },
        subtitle: { en: "Superposition, Entanglement, Decoherence & Gauge Fields", hi: "अध्यारोपण, क्वांटम उलझाव, डिकोहेरेंस व गेज क्षेत्र" },
        essence: {
          en: "Reality at Planck scale: complex probability amplitudes, nonlocality, and fields.",
          hi: "प्लांक पैमाने पर यथार्थ: जटिल तरंग-फलन, गैर-स्थानीयता और क्वांटम क्षेत्र।"
        },
        connections: [
          { targetId: "physics", bridge: { en: "Path integrals derive classical least action in the ℏ → 0 limit", hi: "पाथ-इंटीग्रल ℏ → 0 सीमा में शास्त्रीय न्यूनतम क्रिया नियम देता है" } },
          { targetId: "mathematics", bridge: { en: "Complex Hilbert spaces, Hermitian operators & Lie group symmetries", hi: "हिल्बर्ट समष्टि, हर्मिटियन ऑपरेटर व ली समूह सममिति" } },
          { targetId: "chemistry", bridge: { en: "Pauli exclusion & orbital wavefunctions build the entire periodic table", hi: "पाउली अपवर्जन व कक्षक तरंग-फलन संपूर्ण आवर्त सारणी रचते हैं" } }
        ],
        levels: {
          student: {
            thesis: {
              en: "At atomic scales, nature is not made of tiny billiard balls. Every particle is described by a complex wavefunction ψ(x,t) whose squared magnitude |ψ|² gives probability density. Before measurement, systems exist in coherent superposition; measuring position sharpens momentum uncertainty (Heisenberg), and entangled pairs share correlations stronger than any classical signal.",
              hi: "परमाण्विक स्तर पर प्रकृति सूक्ष्म गोलियों से नहीं बनी। प्रत्येक कण एक तरंग-फलन ψ(x,t) से वर्णित होता है, जिसका वर्ग |ψ|² संभाव्यता घनत्व देता है। मापन से पूर्व कण अध्यारोपण (Superposition) में रहते हैं और उलझे (Entangled) कण दूरी के बावजूद सहसंबद्ध रहते हैं।"
            },
            formula: {
              expr: "iℏ ∂ψ/∂t = Ĥψ   |   Δx · Δp ≥ ℏ / 2",
              note: { en: "Time-dependent Schrödinger equation & Heisenberg uncertainty relation.", hi: "काल-निर्भर श्रोडिंगर समीकरण और हाइज़ेनबर्ग अनिश्चितता सिद्धांत।" }
            },
            pillars: [
              {
                title: { en: "1. Double-Slit Interference", hi: "१. द्वि-छिद्र व्यतिकरण (Interference)" },
                body: { en: "Single electrons fired one by one still build an interference pattern because probability amplitudes add before squaring: |ψ₁ + ψ₂|² ≠ |ψ₁|² + |ψ₂|².", hi: "एक-एक करके छोड़े गए इलेक्ट्रॉन भी व्यतिकरण पैटर्न बनाते हैं क्योंकि तरंग-आयाम पहले जुड़ते हैं, फिर वर्ग होता है।" }
              },
              {
                title: { en: "2. Quantum Tunneling", hi: "२. क्वांटम टनलिंग" },
                body: { en: "Wavefunctions decay exponentially inside energy barriers instead of dropping to zero—enabling nuclear fusion in the Sun and modern flash memory.", hi: "ऊर्जा अवरोध के भीतर तरंग-फलन शून्य होने के बजाय चरघातांकी रूप से घटता है—इसी से सूर्य में नाभिकीय संलयन संभव होता है।" }
              }
            ],
            inquiry: {
              q: { en: "What fundamentally causes Heisenberg's uncertainty Δx · Δp ≥ ℏ/2?", hi: "हाइज़ेनबर्ग के अनिश्चितता सिद्धांत Δx · Δp ≥ ℏ/2 का मूल कारण क्या है?" },
              options: [
                { en: "Position and momentum are Fourier-conjugate properties of the underlying wave; a localized wave necessarily contains many wavelengths.", hi: "स्थिति और संवेग फूरियर-संयुग्मी तरंग गुण हैं; अति-संकेंद्रित तरंग में स्वतः अनेक तरंगदैर्ध्य शामिल होते हैं।" },
                { en: "Clumsy laboratory microscopes bumping into atoms.", hi: "केवल प्रयोगशाला के सूक्ष्मदर्शियों की तकनीकी खराबी।" }
              ],
              answer: 0,
              rationale: { en: "It is a structural theorem of wave mechanics & non-commuting operators [x̂, p̂] = iℏ, not merely measurement disturbance.", hi: "यह [x̂, p̂] = iℏ के गैर-क्रमविनिमेय गणितीय स्वरूप का परिणाम है, केवल यंत्रों की सीमा नहीं।" }
            }
          },
          master: {
            thesis: {
              en: "In Dirac's Hilbert-space formalism, states are rays |ψ⟩ ∈ ℋ, observables are self-adjoint operators Â, and composite entangled states cannot be factored into tensor products |ψ⟩_A ⊗ |ψ⟩_B. John Bell proved (1964) that no local hidden-variable theory can reproduce quantum correlations violating the CHSH inequality |S| ≤ 2 (quantum mechanics reaches 2√2). Meanwhile, environmental decoherence rapidly suppresses off-diagonal density-matrix terms ρ_ij, explaining why macroscopic chairs appear classical.",
              hi: "डिराक के हिल्बर्ट-समष्टि स्वरूप में अवस्थाएँ सदिश |ψ⟩ और प्रेक्षणीय हर्मिटियन ऑपरेटर Â होते हैं। जॉन बेल (१९६४) ने सिद्ध किया कि कोई भी स्थानीय गुप्त-चर सिद्धांत क्वांटम सहसंबंधों (CHSH मान 2√2 > 2) की व्याख्या नहीं कर सकता। पर्यावरणीय डिकोहेरेंस घनत्व-मैट्रिक्स ρ के ऑफ-डायगोनल पदों को नष्ट कर स्थूल जगत को शास्त्रीय रूप देता है।"
            },
            formula: {
              expr: "[x̂, p̂] = iℏ   |   |S_CHSH| ≤ 2 (Local)  vs.  2√2 (Tsirelson Quantum Bound)",
              note: { en: "Canonical commutation algebra & Bell-CHSH nonlocality bound.", hi: "विहित क्रमविनिमेय बीजगणित और बेल-CHSH गैर-स्थानीयता सीमा।" }
            },
            pillars: [
              {
                title: { en: "1. Density Matrix & Decoherence (Einselection)", hi: "१. घनत्व-मैट्रिक्स व डिकोहेरेंस" },
                body: { en: "Tracing out environmental degrees of freedom ρ_S = Tr_E(|Ψ⟩⟨Ψ|) diagonalizes the reduced state in the pointer basis—resolving preferred-basis ambiguity without ad-hoc collapse.", hi: "पर्यावरणीय अवस्थाओं का ट्रेस लेने पर व्यतिकरण पद शून्य हो जाते हैं और 'पॉइन्टर बेसिस' उभरता है।" }
              },
              {
                title: { en: "2. Spinors & Relativistic Dirac Sea", hi: "२. स्पिनर एवं सापेक्षिक डिराक समीकरण" },
                body: { en: "Combining special relativity with quantum mechanics forces 4-component spinors, natural electron spin-1/2, and predicts antimatter.", hi: "विशेष सापेक्षता और क्वांटम को मिलाने से डिराक समीकरण स्वतः स्पिन-1/2 और प्रतिपदार्थ (Antimatter) की भविष्यवाणी करता है।" }
              }
            ],
            inquiry: {
              q: { en: "Does quantum entanglement allow faster-than-light (FTL) communication between two observers?", hi: "क्या क्वांटम उलझाव (Entanglement) से प्रकाश से तेज़ संदेश भेजा जा सकता है?" },
              options: [
                { en: "No — the No-Signaling Theorem proves local marginal statistics Tr_B(ρ_AB) are unaffected by distant unitary operations or measurements.", hi: "नहीं — नो-सिग्नलिंग प्रमेय सिद्ध करता है कि दूरस्थ मापन से स्थानीय प्रायिकता वितरण नहीं बदलता।" },
                { en: "Yes, by forcing spin-up on one particle to send binary 1 instantaneously.", hi: "हाँ, एक कण का स्पिन बदलकर तुरंत बाइनरी १ भेजा जा सकता है।" }
              ],
              answer: 0,
              rationale: { en: "Outcomes remain locally random; correlations only become visible when classical measurement records are compared sub-luminally.", hi: "स्थानीय परिणाम यादृच्छिक रहते हैं; सहसंबंध तभी दिखते हैं जब दोनों पक्ष अपने अभिलेखों की तुलना करते हैं।" }
            }
          },
          phd: {
            thesis: {
              en: "In Quantum Field Theory (QFT), particles are not fundamental—they are quantized normal-mode excitations of relativistic operator-valued fields φ(x) satisfying microcausality [φ(x), φ(y)] = 0 at spacelike separation. Local gauge invariance under SU(3)_c × SU(2)_L × U(1)_Y mandates photon, W/Z, and gluon force carriers. At the quantum-gravity frontier, AdS/CFT holography proposes bulk spacetime geometry itself emerges from boundary quantum entanglement (ER = EPR, Ryu–Takayanagi S_A = Area(γ_A)/4Gℏ).",
              hi: "क्वांटम क्षेत्र सिद्धांत (QFT) में कण मूल नहीं, बल्कि सापेक्षिक क्षेत्रों φ(x) के क्वांटीकृत कंपन हैं। SU(3)×SU(2)×U(1) गेज सममिति बल-वाहक कणों को जन्म देती है। क्वांटम गुरुत्व के शोध-शिखर पर AdS/CFT होलोग्राफी सुझाती है कि स्वयं दिक्-काल की ज्यामिति सीमा पर स्थित क्वांटम उलझाव (Ryu–Takayanagi सूत्र: S_A = Area/4Gℏ) से उद्भव होती है।"
            },
            formula: {
              expr: "Z = ∫ 𝒟φ exp(i/ℏ ∫ d⁴x ℒ_QFT)   |   S(A) = Area(γ_A) / (4 G_N ℏ)",
              note: { en: "Feynman path integral generating functional & Ryu–Takayanagi holographic entanglement entropy.", hi: "फ़ाइनमन पाथ-इंटीग्रल तथा रियू-ताकायानागी होलोग्राफिक एन्ट्रॉपी।" }
            },
            pillars: [
              {
                title: { en: "1. Wilsonian Effective Field Theory & Anomalies", hi: "१. विल्सनियन प्रभावी क्षेत्र सिद्धांत" },
                body: { en: "Renormalization is not a trick to hide infinities—it reflects how UV short-distance physics decouples into running IR couplings g(μ) via Callan–Symanzik beta functions.", hi: "पुनर्सामान्यीकरण अनंत को छिपाने की चाल नहीं, बल्कि यह दर्शाता है कि ऊर्जा पैमाने के साथ बल-युग्मन g(μ) कैसे बदलते हैं।" }
              },
              {
                title: { en: "2. Measurement Problem & Quantum Darwinism", hi: "२. मापन समस्या व क्वांटम डार्विनवाद" },
                body: { en: "Interpretations bifurcate sharply: Everettian unitary branching, Bohmian non-local pilot waves, QBism's personalist Bayesianism, and Rovelli's relational ontology.", hi: "व्याख्याएँ एवरेट के बहु-शाखन, बोहम के पायलट-वेव, क्यूबिज्म और रोवेली के रिलेशनल क्वांटम में विभाजित होती हैं।" }
              }
            ],
            inquiry: {
              q: { en: "What does the Ryu–Takayanagi formula imply about the origin of spacetime geometry in AdS/CFT?", hi: "AdS/CFT में रियू-ताकायानागी सूत्र दिक्-काल ज्यामिति की उत्पत्ति के बारे में क्या संकेत देता है?" },
              options: [
                { en: "Bulk spatial connectivity and minimal surface area are directly proportional to quantum entanglement entropy on the boundary.", hi: "आंतरिक दिक्-काल की ज्यामिति व क्षेत्रफल सीमा पर स्थित क्वांटम उलझाव एन्ट्रॉपी के समानुपाती हैं।" },
                { en: "That entanglement violates general covariance.", hi: "कि उलझाव सामान्य सापेक्षता का उल्लंघन करता है।" }
              ],
              answer: 0,
              rationale: { en: "Van Raamsdonk showed that reducing boundary entanglement literally pinches and tears apart the emergent bulk spacetime geometry.", hi: "वान राम्सडॉन्क ने दिखाया कि सीमा का उलझाव घटाने पर आंतरिक दिक्-काल ज्यामितीय रूप से विभक्त होने लगता है।" }
            }
          }
        }
      },

      {
        id: "physics",
        realm: "law",
        glyph: "∇",
        colorVar: "--chart-1",
        orbitRing: 1,
        angle: 2.9,
        labType: "spacetime-geology",
        title: { en: "Theoretical Physics", hi: "सैद्धांतिक भौतिक विज्ञान" },
        subtitle: { en: "Lagrangian Action, Relativity, Entropy & Symmetry", hi: "लाग्रांजियन क्रिया, सापेक्षता, एन्ट्रॉपी व सममिति" },
        essence: {
          en: "Every conservation law is a hidden symmetry of spacetime and action.",
          hi: "प्रत्येक संरक्षण नियम दिक्-काल और क्रिया की एक छिपी सममिति का रूप है।"
        },
        connections: [
          { targetId: "mathematics", bridge: { en: "Noether's Theorem translates continuous Lie symmetries into conservation laws", hi: "नोदर प्रमेय सतत सममिति को संरक्षण नियमों में बदलता है" } },
          { targetId: "universe", bridge: { en: "Einstein Field Equations govern cosmic expansion and black hole horizons", hi: "आइंस्टीन क्षेत्र समीकरण ब्रह्माण्ड विस्तार और ब्लैक होल संचालित करते हैं" } }
        ],
        levels: {
          student: {
            thesis: {
              en: "Physics unifies motion, forces, heat, and light under universal mathematical laws. Classical mechanics predicts trajectories via forces (F = ma) or energy conservation; Electromagnetism unifies electricity, magnetism, and light as electromagnetic waves (Maxwell); and Thermodynamics shows heat flows toward higher disorder (entropy ΔS ≥ 0).",
              hi: "भौतिक विज्ञान गति, बल, ऊष्मा और प्रकाश को सार्वभौमिक गणितीय नियमों में बांधता है। शास्त्रीय यांत्रिकी बल व ऊर्जा संरक्षण से गति बताती है; मैक्सवेल ने विद्युत, चुंबकत्व और प्रकाश को एकीकृत किया; और ऊष्मागतिकी बताती है कि ऊष्मा उच्च एन्ट्रॉपी (ΔS ≥ 0) की ओर प्रवाहित होती है।"
            },
            formula: {
              expr: "∇·E = ρ/ε₀,   ∇×B = μ₀J + μ₀ε₀ ∂E/∂t   |   ΔS_universe ≥ 0",
              note: { en: "Maxwell unification of light & Second Law arrow of time.", hi: "मैक्सवेल द्वारा प्रकाश का एकीकरण तथा समय का ऊष्मागतिकीय तीर।" }
            },
            pillars: [
              {
                title: { en: "1. Special Relativity & Invariant c", hi: "१. विशेष सापेक्षता व अपरिवर्तनीय प्रकाश-गति" },
                body: { en: "Because the speed of light c is constant for all inertial observers, time dilates and lengths contract to preserve the spacetime interval ds² = −c²dt² + dx².", hi: "सभी जड़त्वीय प्रेक्षकों के लिए प्रकाश की गति c समान रहने से समय-विस्तारण और लंबाई-संकुचन उत्पन्न होते हैं।" }
              },
              {
                title: { en: "2. Statistical Entropy (Boltzmann)", hi: "२. सांख्यिकीय एन्ट्रॉपी (बोल्ट्ज़मान)" },
                body: { en: "Entropy S = k_B ln Ω measures the number of microscopic particle arrangements corresponding to one macroscopic state.", hi: "एन्ट्रॉपी किसी स्थूल अवस्था के अनुरूप सूक्ष्म विन्यासों की संख्या Ω का लघुगणक माप है।" }
              }
            ],
            inquiry: {
              q: { en: "Why does time seem to move only forward even though Newton's and Maxwell's equations are time-reversible?", hi: "न्यूटन और मैक्सवेल के समीकरण समय-उत्क्रमणीय होने पर भी समय केवल आगे क्यों बढ़ता है?" },
              options: [
                { en: "Because the early universe began in an extraordinarily low-entropy initial state (Past Hypothesis).", hi: "क्योंकि प्रारंभिक ब्रह्माण्ड अत्यंत निम्न-एन्ट्रॉपी अवस्था से आरंभ हुआ था (पास्ट हाइपोथिसिस)।" },
                { en: "Because friction violates energy conservation.", hi: "क्योंकि घर्षण ऊर्जा संरक्षण के नियम को तोड़ता है।" }
              ],
              answer: 0,
              rationale: { en: "Microscopic laws are time-symmetric; the macroscopic arrow of time arises statistically from the ultra-low entropy Big Bang boundary condition.", hi: "सूक्ष्म नियम सममित हैं; समय का तीर प्रारंभिक ब्रह्माण्ड की अत्यंत कम एन्ट्रॉपी सीमा-शर्त से जन्म लेता है।" }
            }
          },
          master: {
            thesis: {
              en: "Analytical physics replaces vector force-bookkeeping with Hamilton's Principle of Stationary Action δS = δ∫L(q,q̇,t)dt = 0. Emmy Noether's 1918 theorem proves every differentiable symmetry of the action yields a conserved current: time-translation invariance gives energy conservation, spatial-translation gives momentum, and rotation gives angular momentum. In General Relativity, gravity is not a force—it is the curvature R_μν of a 4D Lorentzian manifold induced by the stress-energy tensor T_μν.",
              hi: "विश्लेषणात्मक भौतिकी बल-गणना के स्थान पर हैमिल्टन के 'स्थिर क्रिया सिद्धांत' δS = 0 का उपयोग करती है। एमी नोदर (१९१८) के प्रमेय के अनुसार क्रिया की प्रत्येक सतत सममिति एक संरक्षण नियम देती है: काल-सममिति से ऊर्जा, स्थान-सममिति से संवेग संरक्षण। सामान्य सापेक्षता में गुरुत्व कोई बल नहीं, बल्कि ऊर्जा-संवेग टेंसर T_μν द्वारा उत्पन्न ४-आयामी दिक्-काल की वक्रता है।"
            },
            formula: {
              expr: "d/dt(∂L/∂q̇) − ∂L/∂q = 0   |   G_μν + Λg_μν = (8πG / c⁴) T_μν",
              note: { en: "Euler–Lagrange equation & Einstein Field Equations coupling geometry to matter-energy.", hi: "ऑयलर-लाग्रांज समीकरण तथा ज्यामिति व ऊर्जा को जोड़ने वाला आइंस्टीन क्षेत्र समीकरण।" }
            },
            pillars: [
              {
                title: { en: "1. Gauge Covariance & Electromagnetism", hi: "१. गेज सहपरिवर्तन व विद्युत-चुंबकत्व" },
                body: { en: "Maxwell's 4 equations collapse into two geometric exterior-derivative equations dF = 0 and d⋆F = J on a U(1) fiber bundle.", hi: "मैक्सवेल के चार समीकरण विभेदक ज्यामिति में केवल dF = 0 और d⋆F = J के रूप में संक्षिप्त हो जाते हैं।" }
              },
              {
                title: { en: "2. Geodesic Motion & Tidal Curvature", hi: "२. जियोडेसिक गति व ज्वारीय वक्रता" },
                body: { en: "Free-falling objects follow straightest paths (geodesics) in curved spacetime; true gravitational field strength is encoded in the Riemann curvature tensor's geodesic deviation.", hi: "मुक्त पतन करने वाले पिंड वक्र दिक्-काल में जियोडेसिक पथ पर चलते हैं; वास्तविक गुरुत्व रीमान वक्रता टेंसर में निहित है।" }
              }
            ],
            inquiry: {
              q: { en: "By Noether's Theorem, what conserved quantity corresponds to invariance under spatial rotation?", hi: "नोदर प्रमेय के अनुसार, स्थानिक घूर्णन (Rotation) के प्रति सममिति से कौन सी राशि संरक्षित होती है?" },
              options: [
                { en: "Angular momentum (J)", hi: "कोणीय संवेग (Angular momentum)" },
                { en: "Electric charge (Q)", hi: "विद्युत आवेश (Electric charge)" }
              ],
              answer: 0,
              rationale: { en: "SO(3) rotational invariance yields angular momentum; U(1) phase symmetry yields electric charge.", hi: "SO(3) घूर्णन सममिति से कोणीय संवेग तथा U(1) गेज सममिति से विद्युत आवेश संरक्षित होता है।" }
            }
          },
          phd: {
            thesis: {
              en: "At the theoretical PhD frontier, General Relativity and Quantum Mechanics collide catastrophically at singularities and Planck-scale curvatures: gravity is perturbatively non-renormalizable (coupling G has mass dimension −2). Furthermore, Penrose's Weyl Curvature Hypothesis, black hole Hawking-Bekenstein entropy (proportional to horizon area, not volume), and non-equilibrium fluctuation theorems (Jarzynski equality ⟨e^{−βW}⟩ = e^{−βΔF}) reshape how spacetime, information, and thermodynamics unify into emergent gravity.",
              hi: "सैद्धांतिक पीएचडी सीमा पर सामान्य सापेक्षता और क्वांटम यांत्रिकी विलक्षणताओं (Singularities) पर टकराते हैं: गुरुत्व पर्टर्बेटिव रूप से अन-रिनॉर्मलाइज़ेबल है। पेनरोज़ की वेइल वक्रता परिकल्पना, ब्लैक होल की क्षेत्रफल-आधारित एन्ट्रॉपी और जारज़िंस्की की गैर-संतुलन समानता ⟨e^{−βW}⟩ = e^{−βΔF} दिक्-काल, सूचना और ऊष्मागतिकी को 'उद्भव गुरुत्व' में पिरोती हैं।"
            },
            formula: {
              expr: "S_BH = (k_B c³ A) / (4 G ℏ)   |   ⟨exp(−β W)⟩ = exp(−β ΔF)",
              note: { en: "Bekenstein–Hawking horizon entropy & Jarzynski exact non-equilibrium work relation.", hi: "बेकेनस्टीन-हॉकिंग क्षितिज एन्ट्रॉपी और जारज़िंस्की गैर-संतुलन समीकरण।" }
            },
            pillars: [
              {
                title: { en: "1. Jacobson's Thermodynamic Derivation of GR", hi: "१. जैकबसन द्वारा ऊष्मागतिकी से सापेक्षता की व्युत्पत्ति" },
                body: { en: "Ted Jacobson proved Einstein's Field Equations can be derived as an equation of state δQ = T dS applied to local Rindler causal horizons—suggesting gravity may be emergent thermodynamics.", hi: "टेड जैकबसन ने सिद्ध किया कि स्थानीय कारण-क्षितिज पर δQ = T dS लागू करने से आइंस्टीन समीकरण प्राप्त होते हैं।" }
              },
              {
                title: { en: "2. Symplectic Manifolds & Topological Phases", hi: "२. सिम्पलेक्टिक मैनिफोल्ड व टोपोलॉजिकल चरण" },
                body: { en: "Classical phase space is a symplectic manifold (M, ω); Chern-Simons invariants and Berry curvature govern topological insulators and quantum Hall states beyond Landau symmetry breaking.", hi: "चेर्न-साइमन्स और बेरी वक्रता लैंडाउ सममिति से परे पदार्थ की टोपोलॉजिकल अवस्थाओं को नियंत्रित करती हैं।" }
              }
            ],
            inquiry: {
              q: { en: "Why does perturbative quantization of Einstein-Hilbert gravity fail at high energies?", hi: "उच्च ऊर्जा पर आइंस्टीन-हिल्बर्ट गुरुत्व का पर्टर्बेटिव क्वांटीकरण क्यों विफल होता है?" },
              options: [
                { en: "Newton's constant G has negative mass dimension [M]⁻², requiring infinitely many counterterms as loop order increases.", hi: "क्योंकि न्यूटन स्थिरांक G का द्रव्यमान-आयाम ऋणात्मक [M]⁻² है, जिससे प्रत्येक लूप स्तर पर अनंत नए काउंटरटर्म चाहिए।" },
                { en: "Because gravitons have infinite electric charge.", hi: "क्योंकि ग्रेविटॉन पर अनंत विद्युत आवेश होता है।" }
              ],
              answer: 0,
              rationale: { en: "Unlike QED or QCD (dimensionless couplings), G ∝ M_Planck⁻² explodes in loop diagrams above Planck energy, motivating String Theory, LQG, or Asymptotic Safety.", hi: "QED के विपरीत G का आयाम प्लांक द्रव्यमान के व्युत्क्रमानुपाती है, जिससे उच्च ऊर्जा पर अनंत विचलन नियंत्रित नहीं हो पाते।" }
            }
          }
        }
      },

      {
        id: "mathematics",
        realm: "law",
        glyph: "∫",
        colorVar: "--chart-2",
        orbitRing: 1,
        angle: 4.15,
        labType: "math-symmetry",
        title: { en: "Higher Mathematics", hi: "उच्च एवं शुद्ध गणित" },
        subtitle: { en: "Topology, Group Theory, Gödel & Kerala Infinite Series", hi: "टोपोलॉजी, समूह सिद्धांत, गोडेल व केरल अनंत श्रेणी" },
        essence: {
          en: "The language of invariant structure, infinite series, and logical boundaries.",
          hi: "अपरिवर्तनीय संरचना, अनंत श्रेणियों और तार्किक सीमाओं की शुद्ध भाषा।"
        },
        connections: [
          { targetId: "siddhanta", bridge: { en: "Madhava (14th c.) derived π/4 & trig Taylor series 250 yrs before Newton/Leibniz", hi: "माधव ने न्यूटन से २५० वर्ष पूर्व त्रिकोणमितीय अनंत श्रेणियाँ खोज ली थीं" } },
          { targetId: "quantum", bridge: { en: "Hilbert spaces, spectral theorems & Lie algebras", hi: "हिल्बर्ट समष्टि, स्पेक्ट्रल प्रमेय और ली बीजगणित" } }
        ],
        levels: {
          student: {
            thesis: {
              en: "Mathematics transcends arithmetic computation: Algebra studies structural relationships and equations; Calculus captures instantaneous rate of change (derivatives) and continuous accumulation (integrals); Linear Algebra treats transformations across high-dimensional vector spaces; and Probability quantifies uncertainty.",
              hi: "गणित केवल अंकगणना नहीं है: बीजगणित संरचनाओं व संबंधों का अध्ययन है; कलन (Calculus) तात्कालिक परिवर्तन दर और सतत संचय को मापता है; रैखिक बीजगणित बहु-आयामी रूपांतरण संभालता है; तथा प्रायिकता अनिश्चितता को नापती है।"
            },
            formula: {
              expr: "∫_a^b f'(x) dx = f(b) − f(a)   |   e^{iπ} + 1 = 0",
              note: { en: "Fundamental Theorem of Calculus & Euler's identity uniting 5 constants.", hi: "कलन का मूलभूत प्रमेय तथा ऑयलर का दिव्य समीकरण।" }
            },
            pillars: [
              {
                title: { en: "1. Proof by Contradiction & Infinity", hi: "१. अंतर्विरोध प्रमाण व अनंत के प्रकार" },
                body: { en: "Euclid proved primes are infinite, and Cantor later proved the continuum of real numbers is strictly larger than the countable infinity of integers (|ℝ| > |ℕ|).", hi: "यूक्लिड ने सिद्ध किया कि अभाज्य संख्याएँ अनंत हैं; कैंटर ने सिद्ध किया कि वास्तविक संख्याओं का अनंत पूर्णांकों के अनंत से बड़ा है।" }
              },
              {
                title: { en: "2. Eigenvalues & Spectral Decomposition", hi: "२. आइगेन-मान एवं स्पेक्ट्रल अपघटन" },
                body: { en: "Eigenvectors reveal the invariant axes of a linear operator—powering everything from vibration modes and PCA data compression to quantum energy levels.", hi: "आइगेन-सदिश किसी रूपांतरण के अपरिवर्तनीय अक्ष दिखाते हैं—जो क्वांटम ऊर्जा स्तरों से लेकर डेटा संपीड़न तक का आधार हैं।" }
              }
            ],
            inquiry: {
              q: { en: "What did Georg Cantor's diagonalization argument demonstrate?", hi: "जॉर्ज कैंटर के विकर्ण (Diagonalization) तर्क ने क्या सिद्ध किया?" },
              options: [
                { en: "Real numbers cannot be placed in one-to-one list with natural numbers — there are hierarchies of infinity.", hi: "वास्तविक संख्याओं को प्राकृतिक संख्याओं की सूची में नहीं गिना जा सकता — अनंत के भी छोटे-बड़े स्तर होते हैं।" },
                { en: "That π is a rational fraction.", hi: "कि π एक परिमेय भिन्न है।" }
              ],
              answer: 0,
              rationale: { en: "Constructing a real number differing in the nth digit from the nth listed number proves uncountability (ℵ₁ / 2^ℵ₀ > ℵ₀).", hi: "प्रत्येक पंक्ति के n-वें अंक को बदलने पर बनी संख्या सूची से बाहर रहती है, जो अगणनीय अनंत सिद्ध करती है।" }
            }
          },
          master: {
            thesis: {
              en: "Graduate mathematics unifies geometry, algebra, and analysis. Galois Theory translates solvability of polynomial equations into symmetry groups of roots. Differential Geometry generalizes calculus to curved n-dimensional Manifolds without needing an ambient flat space. Remarkably, Madhava of Sangamagrama (c. 1340–1425) and Nilakantha Somayaji discovered power series for sin(x), cos(x), and arctan(x)—with explicit rational error-correction terms—centuries before Gregory and Taylor.",
              hi: "स्नातकोत्तर गणित ज्यामिति, बीजगणित और विश्लेषण को एकीकृत करता है। गैल्वॉ सिद्धांत बहुपद समीकरणों के हल को मूलों के सममिति समूहों में बदलता है। विभेदक ज्यामिति वक्र n-आयामी मैनिफोल्ड्स पर कलन करती है। संगमग्राम के माधव (१३४०–१४२५) ने ग्रेगरी-टेलर से सदियों पहले sin(x), cos(x) और π की अनंत श्रेणियाँ तथा त्रुटि-सुधार पद (Correction terms) खोज लिए थे।"
            },
            formula: {
              expr: "π/4 = 1 − 1/3 + 1/5 − 1/7 + ... ± [ (n/2) / (n² + 1) ]   (Mādhava-Līlāvatī Correction)",
              note: { en: "Madhava's infinite Leibniz series augmented by Kerala School asymptotic remainder terms.", hi: "माधव की अनंत श्रेणी एवं केरल गणित संप्रदाय का त्रुटि-न्यूनकरण पद।" }
            },
            pillars: [
              {
                title: { en: "1. Algebraic Topology & Homotopy", hi: "१. बीजगणितीय टोपोलॉजी व होमोटोपी" },
                body: { en: "Topology classifies shapes invariant under smooth deformation: a coffee mug and torus share Euler characteristic χ = 0 and fundamental group π₁ = ℤ × ℤ.", hi: "टोपोलॉजी सतत विरूपण में अपरिवर्तनीय गुणों (जैसे ऑयलर अभिलक्षणिक χ व छिद्र संख्या) से आकृतियों का वर्गीकरण करती है।" }
              },
              {
                title: { en: "2. Complex Analysis & Analytic Continuation", hi: "२. सम्मिश्र विश्लेषण व विश्लेषणात्मक विस्तार" },
                body: { en: "Holomorphic functions are extraordinarily rigid: knowing values on a tiny arc determines the entire global function, enabling the Riemann Zeta function ζ(s).", hi: "सम्मिश्र होलोमॉर्फिक फलन इतने दृढ़ होते हैं कि छोटे से क्षेत्र से संपूर्ण फलन (जैसे रीमान ज़ीटा ζ(s)) परिभाषित हो जाता है।" }
              }
            ],
            inquiry: {
              q: { en: "Why did Madhava add rational correction terms like n/(n²+1) to the end of truncated π/4 series?", hi: "माधव ने कटी हुई π/4 श्रेणी के अंत में n/(n²+1) जैसे परिमेय पद क्यों जोड़े?" },
              options: [
                { en: "Because the alternating harmonic series converges agonizingly slowly; the remainder transformation accelerates convergence to 11+ decimal places in few terms.", hi: "क्योंकि मूल श्रेणी अत्यंत धीमी अभिसरित होती है; अवशेष रूपांतरण से कुछ ही पदों में ११ दशमलव स्थानों तक शुद्ध π मिल जाता है।" },
                { en: "To turn π into a whole integer.", hi: "π को एक पूर्णांक बनाने के लिए।" }
              ],
              answer: 0,
              rationale: { en: "The Kerala school derived higher-order rational remainders (Antya-samskara) yielding ultra-rapid convergence, documented in Yuktibhasha.", hi: "केरल संप्रदाय के 'अंत्य-संस्कार' पदों से श्रेणी का अभिसरण अभूतपूर्व गति से बढ़ जाता है (युक्तिभाषा में प्रमाणित)।" }
            }
          },
          phd: {
            thesis: {
              en: "At the PhD horizon, Gödel's Incompleteness Theorems (1931) proved that any consistent, recursively axiomatizable formal system expressive enough for Peano arithmetic contains true statements it cannot prove—and cannot prove its own consistency. In pure geometry and number theory, Perelman's Ricci Flow proof of Poincaré's Conjecture, Category Theory's functorial unification (Grothendieck Topoi), and the Langlands Program weaving Galois representations to automorphic forms represent the towering frontiers of mathematical truth.",
              hi: "पीएचडी शोध शिखर पर गोडेल के अपूर्णता प्रमेय (१९३१) सिद्ध करते हैं कि अंकगणित जितना समृद्ध कोई भी सुसंगत औपचारिक तंत्र उन सत्य कथनों को सिद्ध नहीं कर सकता जो उसमें निहित हैं, न ही अपनी सुसंगतता स्वयं प्रमाणित कर सकता है। कैटेगरी थ्योरी, ग्रोथेंडिक टोपोई, रिक्की प्रवाह (पोइनकेयर अनुमान) और लैंगलैंड्स प्रोग्राम आधुनिक गणित के भव्य एकीकरण हैं।"
            },
            formula: {
              expr: "Con(T) ⇒ T ⊬ Con(T)   |   ∂g_ij/∂t = −2 R_ij   (Ricci Flow)",
              note: { en: "Gödel's Second Incompleteness Theorem & Hamilton-Perelman Ricci Flow on 3-manifolds.", hi: "गोडेल का द्वितीय अपूर्णता प्रमेय तथा ३-मैनिफोल्ड पर रिक्की प्रवाह समीकरण।" }
            },
            pillars: [
              {
                title: { en: "1. Riemann Hypothesis & Prime Distribution", hi: "१. रीमान परिकल्पना व अभाज्य वितरण" },
                body: { en: "All non-trivial zeros of ζ(s) lying on Re(s) = 1/2 encodes the deepest spectral resonance between prime numbers and random matrix GUE eigenvalues.", hi: "ζ(s) के सभी गैर-तुच्छ शून्यों का Re(s) = 1/2 पर स्थित होना अभाज्य संख्याओं और क्वांटम कैओस स्पेक्ट्रम के बीच रहस्यमयी संबंध दर्शाता है।" }
              },
              {
                title: { en: "2. Category Theory & Homotopy Type Theory", hi: "२. कैटेगरी थ्योरी व होमोटोपी टाइप थ्योरी" },
                body: { en: "Instead of building math from static set membership (∈), Category Theory defines objects solely by their morphisms (arrows) across mathematical universes.", hi: "तत्वों के समुच्चय के बजाय कैटेगरी थ्योरी वस्तुओं को उनके रूपांतरणों (Morphisms) के जाल से परिभाषित करती है।" }
              }
            ],
            inquiry: {
              q: { en: "What fatal flaw did Gödel expose in Hilbert's formalist dream of a complete, self-verifying axiomatic foundation for all mathematics?", hi: "गोडेल ने हिल्बर्ट के 'पूर्ण व स्व-प्रमाणित गणितीय प्रणाली' के स्वप्न में कौन सी मौलिक सीमा उजागर की?" },
              options: [
                { en: "Consistency and completeness cannot coexist in arithmetic systems: any consistent system leaves true arithmetic truths unprovable within it.", hi: "सुसंगतता और पूर्णता एक साथ संभव नहीं हैं: प्रत्येक सुसंगत प्रणाली में कुछ सत्य कथन असिद्ध रहते हैं।" },
                { en: "That arithmetic rules contain division by zero.", hi: "कि अंकगणित में शून्य से भाग मान्य है।" }
              ],
              answer: 0,
              rationale: { en: "Through Gödel numbering and self-referential diagonalization G ↔ 'G is not provable in T', formal provability falls strictly short of semantic truth.", hi: "गोडेल संख्यांकन के द्वारा आत्म-संदर्भित कथन यह सिद्ध करता है कि औपचारिक सिद्धता सदैव तात्विक सत्य से संकीर्ण होती है।" }
            }
          }
        }
      },

      {
        id: "chemistry",
        realm: "law",
        glyph: "⌬",
        colorVar: "--chart-3",
        orbitRing: 1,
        angle: 5.4,
        labType: "bio-chem",
        title: { en: "Chemistry & Molecular Matter", hi: "रसायन विज्ञान एवं आणविक संरचना" },
        subtitle: { en: "Quantum Orbitals, Thermodynamics, Chirality & Prebiotic Synthesis", hi: "क्वांटम कक्षक, ऊष्मागतिकी, काइरैलिटी व पूर्व-जैविक संश्लेषण" },
        essence: {
          en: "Where quantum wavefunctions weave into molecular symmetry, reaction pathways, and life.",
          hi: "जहाँ क्वांटम तरंगें आणविक ज्यामिति, अभिक्रिया गति और जीवन की आधारशिला बनती हैं।"
        },
        connections: [
          { targetId: "quantum", bridge: { en: "Molecular Orbital Theory solves electronic Schrödinger equations via LCAO", hi: "आणविक कक्षक सिद्धांत इलेक्ट्रॉनिक श्रोडिंगर समीकरण का हल है" } },
          { targetId: "biology", bridge: { en: "Homochiral L-amino acids & D-sugars bootstrap self-replicating enzymes", hi: "होमोकाइरल अमीनो अम्ल व शर्करा जीवन के एंजाइम निर्मित करते हैं" } }
        ],
        levels: {
          student: {
            thesis: {
              en: "Chemistry explains how ~118 elements combine via electron sharing (covalent), transfer (ionic), or delocalized seas (metallic) into vast molecular architectures. Reaction feasibility depends on Gibbs free energy (ΔG = ΔH − TΔS), while reaction speed depends on activation energy barriers lowered by catalysts.",
              hi: "रसायन विज्ञान बताता है कि कैसे लगभग ११८ तत्व इलेक्ट्रॉन साझेदारी (सहसंयोजक), स्थानांतरण (आयनिक) या धात्विक बंधों से असंख्य अणु रचते हैं। कोई अभिक्रिया स्वतः होगी या नहीं, यह गिब्स मुक्त ऊर्जा ΔG = ΔH − TΔS तय करती है, और गति को उत्प्रेरक नियंत्रित करते हैं।"
            },
            formula: {
              expr: "ΔG = ΔH − TΔS   |   k = A · exp(−E_a / RT)",
              note: { en: "Thermodynamic spontaneity (Gibbs) & kinetic rate barrier (Arrhenius).", hi: "गिब्स मुक्त ऊर्जा (दिशा) तथा आरहेनियस समीकरण (अभिक्रिया वेग)।" }
            },
            pillars: [
              {
                title: { en: "1. Electronegativity & Polar Architecture", hi: "१. विद्युत-ऋणात्मकता व ध्रुवीय संरचना" },
                body: { en: "Asymmetric electron pull creates hydrogen bonding—giving water its anomalous density, high heat capacity, and role as life's solvent.", hi: "असमान इलेक्ट्रॉन आकर्षण से हाइड्रोजन बंध बनते हैं, जो जल को जीवन का अद्वितीय विलायक बनाते हैं।" }
              },
              {
                title: { en: "2. Equilibrium & Le Chatelier Response", hi: "२. रासायनिक साम्य व ला-शातेलिए नियम" },
                body: { en: "Dynamic chemical equilibrium balances forward and reverse rates; perturbing pressure, heat, or concentration shifts equilibrium to counter stress.", hi: "साम्यावस्था में अग्र और पश्च अभिक्रिया वेग बराबर होते हैं; दबाव या ताप बदलने पर तंत्र संतुलन पुनः स्थापित करता है।" }
              }
            ],
            inquiry: {
              q: { en: "How does a catalyst accelerate a chemical reaction?", hi: "उत्प्रेरक (Catalyst) किसी रासायनिक अभिक्रिया को तेज़ कैसे करता है?" },
              options: [
                { en: "It provides an alternative reaction mechanism with a lower activation energy E_a without altering ΔG.", hi: "यह ΔG को बदले बिना कम सक्रियण ऊर्जा E_a वाला वैकल्पिक मार्ग प्रदान करता है।" },
                { en: "It increases the enthalpy ΔH of products.", hi: "यह उत्पादों की एन्थैल्पी ΔH को बढ़ा देता है।" }
              ],
              answer: 0,
              rationale: { en: "Catalysts stabilize the transition state, lowering E_a equally for forward and reverse paths without changing thermodynamic equilibrium.", hi: "उत्प्रेरक संक्रमण अवस्था (Transition State) को स्थिर कर केवल अवरोध ऊँचाई घटाता है।" }
            }
          },
          master: {
            thesis: {
              en: "In Molecular Orbital (MO) Theory and Frontier Orbital Theory (Fukui), reactivity is governed by symmetry-allowed overlap between HOMO (highest occupied) and LUMO (lowest unoccupied) orbitals—codified in the Woodward–Hoffmann rules. Stereochemistry shows non-superimposable mirror-image enantiomers (chirality) exhibit identical scalar properties yet interact radically differently with biological receptors.",
              hi: "आणविक कक्षक सिद्धांत (MO) व फुकुई के फ्रंटियर कक्षक सिद्धांत में अभिक्रियाशीलता HOMO और LUMO कक्षकों के सममित अतिव्यापन से तय होती है (वुडवर्ड-हॉफमैन नियम)। त्रिविम रसायन (Stereochemistry) दर्शाता है कि दर्पण-प्रतिबिंब अणु (Chiral Enantiomers) भौतिक रूप से समान होते हुए भी जैविक ग्राहियों से भिन्न प्रकार से जुड़ते हैं।"
            },
            formula: {
              expr: "ψ_MO = c_A φ_A ± c_B φ_B   |   [α]_D = α / (l · c)  (Optical Chirality)",
              note: { en: "Linear Combination of Atomic Orbitals (LCAO) & stereochemical optical rotation.", hi: "परमाण्विक कक्षकों का रैखिक संयोजन (LCAO) व प्रकाशीय घूर्णन।" }
            },
            pillars: [
              {
                title: { en: "1. Aromaticity & Hückel 4n+2 Rule", hi: "१. एरोमैटिकता व हकल का 4n+2 नियम" },
                body: { en: "Cyclic planar conjugated π-systems with 4n+2 delocalized electrons achieve extraordinary quantum ring-current resonance stabilization (e.g., benzene, DNA bases).", hi: "चक्रीय समतल तंत्र जिनमें 4n+2 विस्थानीकृत π-इलेक्ट्रॉन हों, असाधारण अनुनाद स्थायित्व प्राप्त करते हैं।" }
              },
              {
                title: { en: "2. Crystal Field & Transition-Metal Catalysis", hi: "२. क्रिस्टल क्षेत्र व संक्रमण धातु उत्प्रेरण" },
                body: { en: "d-orbital splitting (Δ_oct) under ligand fields creates colorful complexes, hemoglobin oxygen-binding, and cross-coupling palladium catalysis.", hi: "लिगैंड क्षेत्र में d-कक्षक विभाजन हीमोग्लोबिन में ऑक्सीजन वाहन और आधुनिक औषधि संश्लेषण को संभव बनाता है।" }
              }
            ],
            inquiry: {
              q: { en: "Why do biological organisms exclusively build proteins from L-amino acids and nucleic acids from D-sugars?", hi: "जैविक प्राणी प्रोटीन में केवल L-अमीनो अम्ल और DNA में केवल D-शर्करा का उपयोग क्यों करते हैं?" },
              options: [
                { en: "Homochirality enables stereospecific alpha-helices and enzymatic active-site lock-and-key catalysis; mixed racemates break polymer folding.", hi: "समकाइरलता (Homochirality) सटीक अल्फा-हेलिक्स व एंजाइम संरचना बनाती है; मिश्रित रूप बहुलक को अस्थिर कर देते हैं।" },
                { en: "Because D-amino acids violate the conservation of mass.", hi: "क्योंकि D-अमीनो अम्ल द्रव्यमान संरक्षण का उल्लंघन करते हैं।" }
              ],
              answer: 0,
              rationale: { en: "Once chiral symmetry broke prebiotically (possibly via circularly polarized UV light or autocatalysis), homochiral templating locked in biological stereo-fidelity.", hi: "प्रारंभिक सममिति टूटने के बाद स्व-उत्प्रेरण से होमोकाइरल बहुलक स्थायी रूप से चयनित हो गए।" }
            }
          },
          phd: {
            thesis: {
              en: "At the PhD frontier, Kohn–Sham Density Functional Theory (DFT) reformulates the intractable 3N-dimensional electronic wavefunction into a 3D electron density functional ρ(r) (Hohenberg–Kohn theorem), enabling quantum-accurate catalyst and material design. Meanwhile, non-adiabatic conical intersections mediate femtosecond photochemistry (retinal vision isomerization), and prebiotic systems chemistry probes autocatalytic metabolic networks (formose & reverse Krebs cycles) in alkaline hydrothermal vents.",
              hi: "पीएचडी स्तर पर कोहन-शैम घनत्व कार्यात्मक सिद्धांत (DFT) जटिल 3N-आयामी तरंग-फलन को 3D इलेक्ट्रॉन घनत्व ρ(r) में बदलकर आणविक डिजाइन संभव बनाता है। वहीं शंकु-प्रतिच्छेदन (Conical Intersections) फेम्टोसेकंड प्रकाश-रसायन (जैसे आँख में रेटिनल का रूपान्तरण) संचालित करते हैं, और पूर्व-जैविक रसायन गहरे समुद्री तापीय छिद्रों में स्व-उत्प्रेरक चक्रों से जीवन की उत्पत्ति खोजता है।"
            },
            formula: {
              expr: "E[ρ] = T_s[ρ] + ∫ v_ext(r)ρ(r)dr + J[ρ] + E_xc[ρ]   (Kohn–Sham DFT)",
              note: { en: "Universal exchange-correlation functional mapping ground-state quantum chemistry.", hi: "मूल अवस्था क्वांटम रसायन का सार्वभौमिक विनिमय-सहसंबंध कार्यात्मक (DFT)।" }
            },
            pillars: [
              {
                title: { en: "1. Breakdown of Born–Oppenheimer at Conical Intersections", hi: "१. शंकु-प्रतिच्छेदन व बोर्न-ओपेनहाइमर सीमा" },
                body: { en: "Where two electronic potential energy surfaces touch, nuclear and electronic motion couple strongly—driving ultrafast radiationless decay that protects DNA from UV photodamage.", hi: "जब दो इलेक्ट्रॉनिक ऊर्जा सतहें मिलती हैं, तो अति-तीव्र विकिरण-रहित क्षय होता है—यही DNA को पराबैंगनी क्षति से बचाता है।" }
              },
              {
                title: { en: "2. Reticular Chemistry & MOF Topological Design", hi: "२. जालीदार रसायन (MOF) व टोपोलॉजिकल संश्लेषण" },
                body: { en: "Linking metal clusters with rigid organic struts yields crystalline frameworks with >7000 m²/g internal surface area for atmospheric water harvesting and CO₂ capture.", hi: "धातु समूहों और कार्बनिक सेतुओं को जोड़कर ऐसे क्रिस्टल बनते हैं जिनका आंतरिक क्षेत्रफल ७००० वर्ग मीटर/ग्राम से अधिक होता है।" }
              }
            ],
            inquiry: {
              q: { en: "What is the central exact guarantee of the First Hohenberg–Kohn Theorem in DFT?", hi: "DFT में प्रथम होहेनबर्ग-कोहन प्रमेय की केंद्रीय गणितीय गारंटी क्या है?" },
              options: [
                { en: "The ground-state electron density ρ(r) uniquely determines the external potential and thus all ground-state quantum properties.", hi: "मूल अवस्था इलेक्ट्रॉन घनत्व ρ(r) बाह्य विभव को अद्वितीय रूप से निर्धारित करता है, अतः सभी क्वांटम गुण इसमें निहित हैं।" },
                { en: "That exchange-correlation energy E_xc is always zero.", hi: "कि विनिमय-सहसंबंध ऊर्जा सदैव शून्य होती है।" }
              ],
              answer: 0,
              rationale: { en: "This bijection replaces a 3N-variable wavefunction with a 3-variable density ρ(x,y,z), though the exact universal E_xc[ρ] remains unknown.", hi: "यह प्रमेय 3N चरों को केवल 3 स्थानिक चरों में समेट देता है, यद्यपि सटीक E_xc की खोज अभी जारी है।" }
            }
          }
        }
      },

      {
        id: "biology",
        realm: "law",
        glyph: "∞",
        colorVar: "--chart-4",
        orbitRing: 1,
        angle: 0.98,
        labType: "bio-chem",
        title: { en: "Biology & Living Complexity", hi: "जीव विज्ञान एवं जैविक जटिलता" },
        subtitle: { en: "Genetics, Epigenetics, Bioenergetics & Connectomics", hi: "आनुवंशिकी, एपिजेनेटिक्स, जैव-ऊर्जा व कनेक्टोमिक्स" },
        essence: {
          en: "How thermodynamic proton gradients, molecular code, and evolution weave living minds.",
          hi: "कैसे प्रोटॉन प्रवणता, आणविक कोड और विकासवाद सजीव चेतन तंत्र का निर्माण करते हैं।"
        },
        connections: [
          { targetId: "chemistry", bridge: { en: "Chemiosmotic ATP synthase is a literal nanoscale rotary molecular turbine", hi: "ATP सिन्थेज़ नैनो-स्तर की वास्तविक घूर्णन आणविक टरबाइन है" } },
          { targetId: "psychology", bridge: { en: "Synaptic LTP/LTD plasticity & connectome wiring underpin memory", hi: "सिनैप्टिक LTP/LTD और न्यूरल कनेक्टोम स्मृति की नींव हैं" } }
        ],
        levels: {
          student: {
            thesis: {
              en: "Life is an information-processing, energy-harvesting system bounded by semi-permeable membranes. DNA stores heritable instructions transcribed into RNA and translated into folded 3D proteins; mitochondria convert food electrons into ATP; and natural selection filters heritable variation across generations.",
              hi: "जीवन अर्ध-पारगम्य झिल्ली में बंधा एक सूचना-प्रसंस्करण व ऊर्जा-संग्रहक तंत्र है। DNA आनुवंशिक निर्देशों को RNA में प्रतिलेखित कर 3D प्रोटीन बनाता है; माइटोकॉन्ड्रिया भोजन से ATP रचते हैं; तथा प्राकृतिक चयन पीढ़ियों में अनुकूल विविधता को चुनता है।"
            },
            formula: {
              expr: "DNA → (Transcription) → mRNA → (Translation) → Protein → Phenotype",
              note: { en: "The Central Dogma of molecular information flow (with reverse-transcription nuances).", hi: "आणविक सूचना प्रवाह का केंद्रीय सिद्धांत (Central Dogma)।" }
            },
            pillars: [
              {
                title: { en: "1. Cellular Bioenergetics (ATP)", hi: "१. कोशिकीय जैव-ऊर्जा (ATP)" },
                body: { en: "Every thought and heartbeat consumes ATP; your body recycles roughly its own body weight in ATP molecules every single day.", hi: "प्रत्येक विचार और धड़कन ATP खर्च करती है; मानव शरीर प्रतिदिन लगभग अपने वजन के बराबर ATP का पुनर्चक्रण करता है।" }
              },
              {
                title: { en: "2. Adaptive Immune Memory", hi: "२. अनुकूली प्रतिरक्षा स्मृति" },
                body: { en: "V(D)J somatic recombination shuffles gene segments to generate billions of distinct antibody receptors anticipating unseen pathogens.", hi: "V(D)J पुनर्संयोजन कुछ ही जीनों से अरबों प्रकार के एंटीबॉडी रिसेप्टर रचकर अज्ञात रोगाणुओं से लड़ता है।" }
              }
            ],
            inquiry: {
              q: { en: "What drives ATP Synthase to physically spin and synthesize ATP?", hi: "ATP सिन्थेज़ को भौतिक रूप से घुमाकर ATP बनाने के लिए कौन सी ऊर्जा प्रेरित करती है?" },
              options: [
                { en: "An electrochemical proton (H⁺) gradient across the inner mitochondrial membrane (chemiosmosis).", hi: "आंतरिक माइटोकॉन्ड्रियल झिल्ली के पार विद्युत-रासायनिक प्रोटॉन (H⁺) प्रवणता।" },
                { en: "Direct photon absorption inside mammalian brain cells.", hi: "स्तनधारी मस्तिष्क कोशिकाओं में सीधे सूर्य-प्रकाश का अवशोषण।" }
              ],
              answer: 0,
              rationale: { en: "Peter Mitchell's chemiosmotic theory showed life runs primarily on transmembrane proton gradients, not direct chemical bonds alone.", hi: "पीटर मिशेल के रसायन-परासरण सिद्धांत ने सिद्ध किया कि जीवन का मूल इंजन झिल्ली के पार प्रोटॉन प्रवणता है।" }
            }
          },
          master: {
            thesis: {
              en: "At graduate depth, the genome is not a static blueprint—it is a dynamic 3D chromatin architecture regulated by Epigenetics (histone acetylation/methylation, DNA CpG methylation, non-coding RNAs) without changing the underlying base sequence. Evolution itself operates mathematically via replicator-mutator dynamics, kin selection (Hamilton's rule rB > C), and evolutionary game theory (ESS).",
              hi: "स्नातकोत्तर स्तर पर जीनोम कोई स्थिर ब्लूप्रिंट नहीं, बल्कि एपिजेनेटिक्स (हिस्टोन संशोधन, DNA मिथाइलेशन, नॉन-कोडिंग RNA) द्वारा नियंत्रित गतिशील 3D क्रोमैटिन संरचना है। विकासवाद हैमिल्टन के नियम (rB > C) और विकासवादी गेम थ्योरी (ESS) के गणितीय नियमों से चलता है।"
            },
            formula: {
              expr: "r · B > C  (Hamilton's Inclusive Fitness)   |   dx_i/dt = x_i [ f_i(x) − φ(x) ]  (Replicator Eq.)",
              note: { en: "Mathematical altruism condition & evolutionary population game dynamics.", hi: "समावेशी फिटनेस (हैमिल्टन नियम) तथा प्रतिकृति गतिकी समीकरण।" }
            },
            pillars: [
              {
                title: { en: "1. Waddington's Epigenetic Landscape", hi: "१. वैडिंगटन का एपिजेनेटिक परिदृश्य" },
                body: { en: "Stem cells roll down bifurcating attractor valleys into distinct cell fates (neuron, hepatocyte) stabilized by transcription-factor feedback loops—reversible via Yamanaka factors.", hi: "स्टेम कोशिकाएँ जीन नियामक नेटवर्क की घाटियों से गुजरकर विशिष्ट कोशिका रूप लेती हैं, जिन्हें यामानाका कारकों से पुनः प्रारंभिक किया जा सकता है।" }
              },
              {
                title: { en: "2. Endosymbiosis & Eukaryotic Leap", hi: "२. अंतःसहजीवन (Endosymbiosis) छलांग" },
                body: { en: "Complex life emerged once ~2 Gya when an archaeon engulfed an alphaproteobacterium (becoming mitochondria), expanding energetic capacity per gene by four orders of magnitude.", hi: "लगभग २ अरब वर्ष पूर्व एक आर्किया द्वारा बैक्टीरिया को आत्मसात करने से माइटोकॉन्ड्रिया बने, जिससे जटिल बहुकोशिकीय जीवन संभव हुआ।" }
              }
            ],
            inquiry: {
              q: { en: "In Hamilton's rule rB > C, why can sterile worker bees evolve through natural selection?", hi: "हैमिल्टन के नियम rB > C के अनुसार, बांझ श्रमिक मधुमक्खियाँ प्राकृतिक चयन से कैसे विकसित हो सकीं?" },
              options: [
                { en: "Haplodiploid genetics gives sisters high relatedness (r = 0.75), making helping raise sisters genetically fitter than personal reproduction.", hi: "हैप्लोडिप्लॉइड आनुवंशिकी में बहनों की आनुवंशिक समानता r = 0.75 होती है, जिससे बहनों का पालन करना जीन प्रसार में अधिक लाभकारी होता है।" },
                { en: "Because bees lack DNA.", hi: "क्योंकि मधुमक्खियों में DNA नहीं होता।" }
              ],
              answer: 0,
              rationale: { en: "Selection acts at the gene level (inclusive fitness): genes promoting altruism spread when relatedness times benefit exceeds personal cost.", hi: "प्राकृतिक चयन जीन के स्तर पर कार्य करता है; उच्च आनुवंशिक संबंध r परोपकारी व्यवहार को विकासवादी रूप से स्थिर बनाता है।" }
            }
          },
          phd: {
            thesis: {
              en: "At the PhD frontier, structural biology (AlphaFold-era protein folding physics) investigates liquid–liquid phase separation (LLPS) of intrinsically disordered proteins forming membraneless condensates inside cells. Simultaneously, Origin-of-Life (Abiogenesis) bridges RNA-world ribozyme catalysis with Nick Lane's proton-motive pH gradients across iron-sulfur hydrothermal membranes, while Systems Neurobiology maps complete synaptic connectomes to dissect how oscillatory synchrony implements neural computation.",
              hi: "पीएचडी स्तर पर संरचनात्मक जीवविज्ञान कोशिका के भीतर झिल्ली-रहित द्रव-चरण पृथक्करण (LLPS) का अध्ययन करता है। जीवन की उत्पत्ति (Abiogenesis) का शोध RNA-जगत राइबोज़ाइम और लौह-गंधक तापीय झिल्लियों की प्रोटॉन-प्रवणता को जोड़ता है, जबकि कनेक्टोमिक्स संपूर्ण सिनैप्टिक मानचित्र से मस्तिष्क की गणना का रहस्य खोलता है।"
            },
            formula: {
              expr: "ΔG_fold = ΔH_chain − TΔS_conf + ΔG_solv   |   V_m(t): C_m dV/dt = −∑ g_i(V,t)(V − E_i) + I_syn",
              note: { en: "Protein folding free-energy funnel & Hodgkin-Huxley biophysical membrane dynamics.", hi: "प्रोटीन फोल्डिंग मुक्त ऊर्जा कीप तथा हॉजकिन-हक्सले तंत्रिका झिल्ली समीकरण।" }
            },
            pillars: [
              {
                title: { en: "1. Membraneless Biomolecular Condensates (LLPS)", hi: "१. झिल्ली-रहित जैव-आणविक संघनन (LLPS)" },
                body: { en: "Multivalent weak interactions among intrinsically disordered regions nucleate dynamic droplets (nucleolus, stress granules) concentrating biochemical reactions on demand.", hi: "असंरचित प्रोटीन खंड बहु-संयोजक दुर्बल बंधों से कोशिका के भीतर गतिशील सूक्ष्म बूंदें बनाकर अभिक्रियाओं को नियंत्रित करते हैं।" }
              },
              {
                title: { en: "2. LUCA & Hydrothermal Proton Motive Force", hi: "२. LUCA व तापीय झरने का प्रोटॉन इंजन" },
                body: { en: "Phylogenetic reconstruction of the Last Universal Common Ancestor (LUCA, ~4.2 Gya) reveals Wood-Ljungdahl acetyl-CoA carbon fixation powered by natural geological ΔpH gradients.", hi: "आदिम पूर्वज LUCA (~४.२ अरब वर्ष पूर्व) के जीन दर्शाते हैं कि आरंभिक जीवन प्राकृतिक भूगर्भीय pH-अंतर से कार्बन स्थिरीकरण करता था।" }
              }
            ],
            inquiry: {
              q: { en: "How does Levinthal's Paradox get resolved in real protein folding?", hi: "वास्तविक प्रोटीन फोल्डिंग में लेविन्थाल के विरोधाभास (Levinthal's Paradox) का समाधान कैसे होता है?" },
              options: [
                { en: "Proteins do not search conformations randomly; evolutionary sequences sculpt a smooth, biased folding energy funnel.", hi: "प्रोटीन यादृच्छिक खोज नहीं करते; विकासवाद द्वारा रचित चिकना 'ऊर्जा कीप' (Energy Funnel) उन्हें मिलीसेकंड में सही आकार तक ले जाता है।" },
                { en: "Proteins fold only after reaching absolute zero temperature.", hi: "प्रोटीन केवल परम शून्य तापमान पर मुड़ते हैं।" }
              ],
              answer: 0,
              rationale: { en: "Random search over ~10^{300} conformations would outlast the universe; local native contacts bias the free-energy funnel rapidly toward the global minimum.", hi: "स्थानीय आणविक आकर्षण अणु को ऊर्जा-ढलान के सहारे अत्यंत तीव्र गति से न्यूनतम ऊर्जा अवस्था में पहुँचा देते हैं।" }
            }
          }
        }
      },

      {
        id: "universe",
        realm: "cosmos",
        glyph: "✺",
        colorVar: "--chart-5",
        orbitRing: 2,
        angle: 0.15,
        labType: "spacetime-geology",
        title: { en: "Universe & Deep Cosmology", hi: "ब्रह्माण्ड विज्ञान एवं विश्व-उत्पत्ति" },
        subtitle: { en: "Inflation, CMB, Dark Sector, Black Holes & Cyclic Brahmanda", hi: "स्फीति, CMB, डार्क ऊर्जा, ब्लैक होल व चक्रीय ब्रह्माण्ड" },
        essence: {
          en: "From quantum vacuum fluctuations at 10⁻³⁵s to cosmic horizons and black hole entropy.",
          hi: "१०⁻³⁵ सेकंड के क्वांटम उतार-चढ़ाव से ब्रह्माण्डीय क्षितिज और ब्लैक होल एन्ट्रॉपी तक।"
        },
        connections: [
          { targetId: "physics", bridge: { en: "Friedmann equations apply General Relativity to a homogeneous cosmos", hi: "फ्रीडमैन समीकरण ब्रह्माण्ड पर सामान्य सापेक्षता लागू करते हैं" } },
          { targetId: "khagolshastra", bridge: { en: "Puranic Kalpa (4.32B yrs) timescales vs. modern 13.8B-year cosmic age", hi: "पौराणिक कल्प (४.३२ अरब वर्ष) व आधुनिक १३.८ अरब वर्ष की काल-तुलना" } }
        ],
        levels: {
          student: {
            thesis: {
              en: "Our observable universe began ~13.8 billion years ago in a hot, dense state and has been expanding ever since—stretching light toward red wavelengths (cosmological redshift). The Cosmic Microwave Background (380,000 years post-Big Bang) is the oldest light we can see, while ordinary atoms account for only ~5% of cosmic energy alongside ~27% Dark Matter and ~68% Dark Energy.",
              hi: "हमारा दृश्य ब्रह्माण्ड लगभग १३.८ अरब वर्ष पूर्व अत्यंत सघन व तप्त अवस्था से विस्तृत होना आरंभ हुआ। ३.८ लाख वर्ष बाद मुक्त हुआ 'कॉस्मिक माइक्रोवेव बैकग्राउंड' (CMB) प्राचीनतम प्रकाश है। पूरे ब्रह्माण्ड में साधारण परमाणु केवल ~५% हैं, जबकि ~२७% डार्क मैटर और ~६८% डार्क एनर्जी है।"
            },
            formula: {
              expr: "v = H₀ · d   |   Ω_baryon (5%) + Ω_DM (27%) + Ω_Λ (68%) ≈ 1.00",
              note: { en: "Hubble–Lemaître expansion law & flat cosmic energy budget.", hi: "हबल विस्तार नियम तथा ब्रह्माण्ड का सपाट ऊर्जा बजट।" }
            },
            pillars: [
              {
                title: { en: "1. Expansion of Space Itself", hi: "१. स्वयं आकाश का विस्तार" },
                body: { en: "Galaxies are not flying through static space like shrapnel; the metric of space itself stretches between unbound galaxy clusters.", hi: "आकाशगंगाएँ स्थिर अंतरिक्ष में नहीं उड़ रहीं, बल्कि उनके बीच का दिक्-काल ही फैल रहा है।" }
              },
              {
                title: { en: "2. Stellar Nucleosynthesis", hi: "२. तारकीय नाभिकीय संलयन" },
                body: { en: "The Big Bang forged only H, He, and trace Li; carbon in DNA, oxygen in breath, and gold in rings were forged inside dying stars and neutron-star mergers.", hi: "हमारे शरीर का कार्बन, ऑक्सीजन और लोहा मृत तारों व न्यूट्रॉन तारों के विलय में निर्मित हुए थे।" }
              }
            ],
            inquiry: {
              q: { en: "What is the strongest direct evidence that Dark Matter is not ordinary unseen dust or planets?", hi: "डार्क मैटर साधारण अदृश्य धूल या ग्रह नहीं है, इसका सबसे प्रबल प्रमाण क्या है?" },
              options: [
                { en: "CMB acoustic peak ratios and Big Bang nucleosynthesis show non-baryonic cold matter outweighs normal atoms ~5:1.", hi: "CMB के ध्वनिक शिखर अनुपात व नाभिकीय संश्लेषण दर्शाते हैं कि गैर-बैरियोनिक पदार्थ सामान्य परमाणुओं से ५ गुना अधिक है।" },
                { en: "Because dust absorbs only infrared light.", hi: "क्योंकि धूल केवल अवरक्त प्रकाश को सोखती है।" }
              ],
              answer: 0,
              rationale: { en: "Baryonic matter interacts electromagnetically and leaves distinct acoustic odd/even peak ratios in CMB power spectra that non-baryonic dark matter avoids.", hi: "साधारण पदार्थ फोटॉन से टकराकर CMB में विशिष्ट विषम-सम शिखर बनाता है, जिससे डार्क मैटर की गैर-बैरियोनिक प्रकृति सिद्ध होती है।" }
            }
          },
          master: {
            thesis: {
              en: "The FLRW metric and Friedmann equations govern cosmic scale factor a(t). Cosmic Inflation—an exponential expansion driven by an inflaton scalar field before 10⁻³² s—solves the Horizon and Flatness problems while stretching microscopic quantum zero-point fluctuations into the macroscopic density seeds that grew every galaxy cluster (seen as 10⁻⁵ ΔT/T CMB ripples).",
              hi: "FLRW मीट्रिक और फ्रीडमैन समीकरण ब्रह्माण्डीय पैमाना कारक a(t) को नियंत्रित करते हैं। १०⁻³² सेकंड से पूर्व घटित 'कॉस्मिक इन्फ्लेशन' (स्फीति) क्षितिज और समतलता समस्याओं को हल करता है, तथा सूक्ष्म क्वांटम उतार-चढ़ाव को खींचकर आकाशगंगाओं के बीज (CMB में 10⁻⁵ तापमान अंतर) बना देता है।"
            },
            formula: {
              expr: "(ȧ / a)² = (8πG / 3)ρ − kc² / a² + Λc² / 3   (Friedmann Equation)",
              note: { en: "Dynamic scale-factor evolution uniting matter, curvature k, and cosmological constant Λ.", hi: "पदार्थ, वक्रता k तथा ब्रह्माण्डीय स्थिरांक Λ को जोड़ने वाला फ्रीडमैन समीकरण।" }
            },
            pillars: [
              {
                title: { en: "1. Gravitational Lensing & Cosmic Web", hi: "१. गुरुत्वीय लेंसिंग व ब्रह्माण्डीय जाल" },
                body: { en: "Dark matter filaments form the invisible gravitational scaffolding revealed by distorted background galaxy arcs (weak & strong lensing).", hi: "डार्क मैटर के तंतु अदृश्य गुरुत्वीय ढाँचा बनाते हैं, जिसे पृष्ठभूमि की आकाशगंगाओं के प्रकाश के मुड़ने (लेंसिंग) से मापा जाता है।" }
              },
              {
                title: { en: "2. Hawking Radiation & Horizon Temperature", hi: "२. हॉकिंग विकिरण व क्षितिज तापमान" },
                body: { en: "Quantum field theory in curved spacetime shows event horizons radiate thermally at T_H = ℏc³/(8πGMk_B), causing black holes to slowly evaporate.", hi: "वक्र दिक्-काल में क्वांटम क्षेत्र के कारण ब्लैक होल क्षितिज से T_H तापमान का ऊष्मीय विकिरण निकलता है।" }
              }
            ],
            inquiry: {
              q: { en: "Why does Cosmic Inflation leave a nearly scale-invariant (n_s ≈ 0.965) spectrum of primordial fluctuations?", hi: "कॉस्मिक इन्फ्लेशन आदिम घनत्व उतार-चढ़ाव का लगभग स्केल-अपरिवर्तनीय स्पेक्ट्रम (n_s ≈ 0.965) क्यों छोड़ता है?" },
              options: [
                { en: "Because the Hubble rate H remains nearly constant during slow-roll inflation as quantum modes exit the horizon at successive times.", hi: "क्योंकि स्लो-रोल स्फीति के दौरान हबल दर H लगभग स्थिर रहती है और क्वांटम तरंगें एक के बाद एक क्षितिज पार कर जम जाती हैं।" },
                { en: "Because gravity vanishes completely at early times.", hi: "क्योंकि आरंभिक समय में गुरुत्व पूरी तरह शून्य था।" }
              ],
              answer: 0,
              rationale: { en: "Slowly rolling down the inflaton potential V(φ) makes each k-mode freeze out at almost identical amplitude ~H²/(2πφ̇), with slight tilt 1 − n_s > 0.", hi: "स्लो-रोल विभव पर क्षितिज पार करते समय प्रत्येक तरंग लगभग समान आयाम पर स्थिर हो जाती है।" }
            }
          },
          phd: {
            thesis: {
              en: "At the PhD cosmology frontier, the Black Hole Information Paradox confronts unitarity: Hawking's original semi-classical calculation yielded a monotonically growing radiation entropy curve, violating quantum unitarity. Recent 'Quantum Extremal Surface' (Island Formula) breakthroughs recover the unitary Page Curve without modifying low-energy GR. Meanwhile, the Hubble Tension (Planck CMB H₀ ≈ 67.4 vs. local Cepheid/JWST H₀ ≈ 73 km/s/Mpc) and Conformal Cyclic / Quantum Bounce models challenge ΛCDM's completeness.",
              hi: "पीएचडी स्तर पर ब्लैक होल सूचना विरोधाभास क्वांटम एकात्मकता (Unitarity) से टकराता है: आधुनिक 'क्वांटम एक्सट्रीमल सरफेस' (Island Formula) ने सिद्ध किया कि पेज वक्र (Page Curve) एकात्मकता की रक्षा करता है। वहीं हबल तनाव (CMB से ६७.४ बनाम स्थानीय ७३ km/s/Mpc) और पेनरोज़ का चक्रीय ब्रह्माण्ड मॉडल ΛCDM की पूर्णता को चुनौती देते हैं।"
            },
            formula: {
              expr: "S(R) = min_I ext_{∂I} [ Area(∂I)/(4Gℏ) + S_bulk(R ∪ I) ]   (Island Formula)",
              note: { en: "Quantum Extremal Surface formula recovering unitary Page curve of evaporating black holes.", hi: "ब्लैक होल की सूचना-संरक्षण सिद्ध करने वाला क्वांटम एक्सट्रीमल आइलैंड सूत्र।" }
            },
            pillars: [
              {
                title: { en: "1. The Cosmological Constant (10¹²⁰) Mystery", hi: "१. ब्रह्माण्डीय स्थिरांक (10¹²⁰) का रहस्य" },
                body: { en: "Naive QFT zero-point vacuum energy exceeds observed dark energy density ρ_Λ by ~120 orders of magnitude—the severest fine-tuning crisis in theoretical physics.", hi: "QFT की शून्य-बिंदु निर्वात ऊर्जा प्रेक्षित डार्क एनर्जी से १०¹²⁰ गुना अधिक निकलती है—जो आधुनिक भौतिकी का सबसे बड़ा रहस्य है।" }
              },
              {
                title: { en: "2. Brahmanda Cyclicity vs. Conformal Rescaling", hi: "२. ब्रह्माण्ड-कल्प चक्र बनाम कन्फॉर्मल चक्रीयता" },
                body: { en: "Ancient Puranic/Surya-Siddhanta Kalpa cycles (4.32×10⁹ years per Day of Brahma) resonate conceptually with Penrose's CCC, where an infinitely expanded massless aeon rescales conformally into a new Big Bang.", hi: "प्राचीन कल्प-चक्र की परिकल्पना पेनरोज़ के CCC से दार्शनिक साम्य रखती है जहाँ अनंत विस्तारित शून्य-द्रव्यमान युग नए बिग बैंग में रूपांतरित होता है।" }
              }
            ],
            inquiry: {
              q: { en: "What resolves the Page Curve paradox in the Island Formula after the Page time?", hi: "पेज समय (Page time) के बाद आइलैंड सूत्र में सूचना विरोधाभास कैसे सुलझता है?" },
              options: [
                { en: "A non-trivial quantum extremal 'island' inside the black hole interior becomes part of the radiation's entanglement wedge, causing entropy to turn down.", hi: "ब्लैक होल के भीतर एक क्वांटम द्वीप (Island) विकिरण के उलझाव-क्षेत्र में जुड़ जाता है, जिससे एन्ट्रॉपी घटने लगती है।" },
                { en: "Information is permanently deleted into a second universe.", hi: "सूचना स्थायी रूप से नष्ट हो जाती है।" }
              ],
              answer: 0,
              rationale: { en: "Minimizing generalized entropy over competing saddle points switches dominance at Page time, mirroring unitary evaporation.", hi: "पेज समय पर आंतरिक द्वीप वाला सैडल-पॉइंट प्रभावी हो जाता है, जिससे विकिरण की एन्ट्रॉपी शून्य की ओर लौटती है।" }
            }
          }
        }
      },

      {
        id: "khagolshastra",
        realm: "cosmos",
        glyph: "☉",
        colorVar: "--chart-6",
        orbitRing: 2,
        angle: 1.4,
        labType: "khagol-astrolabe",
        title: { en: "Khagolshastra (Indian Astronomy)", hi: "खगोलशास्त्र (भारतीय ज्योतिर्विज्ञान)" },
        subtitle: { en: "Nakshatra Sphere, Ayanamsha Precession, Aryabhata & Jantar Mantar", hi: "नक्षत्र चक्र, अयनांश, आर्यभट का भू-भ्रमण व जंतर मंतर" },
        essence: {
          en: "Classical sky-mapping uniting spherical trigonometry, axial precession, and stone observatories.",
          hi: "गोलीय त्रिकोणमिति, अयनांश गति और प्रस्तर वेधशालाओं का सटीक खगोलीय विज्ञान।"
        },
        connections: [
          { targetId: "siddhanta", bridge: { en: "Suryasiddhanta & Aryabhatiya supply the mathematical kinematics of planetary orbits", hi: "सूर्यसिद्धान्त और आर्यभटीय ग्रह-गति का गणितीय आधार देते हैं" } },
          { targetId: "universe", bridge: { en: "Sidereal vs. tropical coordinate frames in modern astrometry", hi: "आधुनिक खगोल-मापन में सायन बनाम निरयण निर्देशांक तंत्र" } }
        ],
        levels: {
          student: {
            thesis: {
              en: "Khagolshastra (literally 'the treatise of the celestial sphere') is India's classical observational and mathematical astronomy—distinct from superstition. It divides the 360° ecliptic into 27 Nakshatras (13°20' each) and 12 Rashis (30° each), tracks planetary conjunctions, solar/lunar eclipses via lunar nodes (Rahu-Ketu = ascending/descending ecliptic nodes), and relies on physical instruments like the Gola-Yantra (armillary sphere) and Samrat Yantra.",
              hi: "खगोलशास्त्र (ख-गोल = आकाश मंडल का विज्ञान) भारत का विशुद्ध प्रेक्षणात्मक और गणितीय आकाश विज्ञान है। यह ३६०° क्रांतिवृत्त को २७ नक्षत्रों (प्रत्येक १३°२०') में बाँटता है, चंद्रपात (राहु-केतु = क्रांतिवृत्त व चंद्रकक्षा के प्रतिच्छेद बिंदु) से ग्रहण की सटीक गणना करता है और सम्राट यंत्र जैसे उपकरणों से समय व अक्षांश मापता है।"
            },
            formula: {
              expr: "360° / 27 Nakṣatras = 13°20' = 800'   |   Rāhu/Ketu = Lunar–Ecliptic Nodes (Ω, ☋)",
              note: { en: "Classical ecliptic angular partitioning & orbital node geometry of eclipses.", hi: "नक्षत्र विभाजन तथा ग्रहण के लिए चंद्र-क्रांतिवृत्त पात ज्यामिति।" }
            },
            pillars: [
              {
                title: { en: "1. Aryabhata's Earth Rotation Insight (499 CE)", hi: "१. आर्यभट का पृथ्वी-घूर्णन सिद्धांत (४९९ ई.)" },
                body: { en: "In Aryabhatiya (Golapada 9), Aryabhata explicitly used the moving-boat analogy to prove stars appear to move westward only because the Earth rotates eastward on its axis.", hi: "आर्यभट ने नाव के उदाहरण से स्पष्ट किया कि तारे स्थिर हैं और पृथ्वी के पूर्व की ओर घूमने से आकाश पश्चिम जाता प्रतीत होता है।" }
              },
              {
                title: { en: "2. Eclipse Shadows Without Mythology", hi: "२. ग्रहण का विशुद्ध छाया-विज्ञान" },
                body: { en: "Aryabhata and Varahamihira mathematically computed lunar eclipse duration from Earth's conical umbra radius and solar eclipse parallax.", hi: "आर्यभट और वराहमिहिर ने पृथ्वी की शंक्वाकार छाया से चंद्र ग्रहण की अवधि और लंबन (Parallax) से सूर्य ग्रहण की सटीक गणना की।" }
              }
            ],
            inquiry: {
              q: { en: "In Khagolshastra, what do Rahu and Ketu represent geometrically?", hi: "खगोलशास्त्र में 'राहु' और 'केतु' ज्यामितीय रूप से क्या दर्शाते हैं?" },
              options: [
                { en: "The ascending and descending nodes where the Moon's inclined (~5.1°) orbit intersects the Sun's ecliptic plane.", hi: "वे आरोही और अवरोही पात-बिंदु जहाँ चंद्रमा की (~५.१° झुकी) कक्षा सूर्य के क्रांतिवृत्त को काटती है।" },
                { en: "Two solid planets orbiting between Mars and Jupiter.", hi: "मंगल और बृहस्पति के बीच स्थित दो ठोस ग्रह।" }
              ],
              answer: 0,
              rationale: { en: "Eclipses can occur only when New or Full Moon occurs near these two mathematical intersection nodes (Chandra-pata).", hi: "ग्रहण केवल तभी होता है जब अमावस्या या पूर्णिमा इन दो पात-बिंदुओं के निकट घटित हो।" }
            }
          },
          master: {
            thesis: {
              en: "Classical Khagolshastra masters coordinate transforms across three celestial frames: Horizon (Kshitija: altitude/azimuth), Equatorial (Vishuva: declination Kranti & right ascension), and Ecliptic (Apakrama: longitude & latitude Vikshepa). Crucially, it separates the Tropical frame (Sayana, anchored to Vernal Equinox) from the Sidereal frame (Nirayana, anchored to fixed star Spica/Chitra at 180°), linked by Ayanamsha—slowly shifting at ~50.29\"/year due to Earth's axial wobble.",
              hi: "शास्त्रीय खगोलशास्त्र तीन आकाशीय तंत्रों—क्षितिज (उन्नतांश/दिगांश), विषुवत (क्रांति व विषुवांश) और क्रांतिवृत्त (देशांतर व विक्षेप)—के बीच त्रिकोणमितीय रूपांतरण करता है। यह सायन (वसंत संपात आधारित) और निरयण (स्थिर तारा चित्रा/स्पाइका १८०° आधारित) तंत्रों को 'अयनांश' द्वारा जोड़ता है, जो पृथ्वी के अक्षीय डोलन से ~५०.२९\" प्रति वर्ष खिसकता है।"
            },
            formula: {
              expr: "sin(δ) = sin(λ) · sin(ε)   (Declination)   |   λ_Nirayana = λ_Sayana − Ayanāṁśa(t)",
              note: { en: "Ecliptic-to-equatorial spherical conversion (ε ≈ 23.44°) & precessional offset.", hi: "क्रांतिवृत्त से विषुवत रूपांतरण तथा सायन-निरयण अयनांश संबंध।" }
            },
            pillars: [
              {
                title: { en: "1. Samrat Yantra at Jantar Mantar", hi: "१. जंतर मंतर का सम्राट यंत्र" },
                body: { en: "Sawai Jai Singh II's 27-meter equinoctial sundial aligns its gnomon parallel to Earth's polar axis (26.9°N in Jaipur), reading local solar time to ~2-second precision.", hi: "जयपुर का २७ मीटर ऊँचा सम्राट यंत्र पृथ्वी के ध्रुवीय अक्ष के समानांतर झुका है और सूर्य की छाया से ~२ सेकंड तक शुद्ध समय बताता है।" }
              },
              {
                title: { en: "2. Chara & Deshantara (Latitude & Longitude Correction)", hi: "२. चर-संस्कार व देशांतर संशोधन" },
                body: { en: "Khagol astronomers converted Universal Ujjain Mean Time (located on the prime meridian) to local sunrise/day-length via Earth-radius arc trigonometry.", hi: "उज्जैन के मध्य रेखा देशांतर से स्थानीय सूर्योदय व दिनमान निकालने हेतु चर-ज्या त्रिकोणमिति का प्रयोग होता था।" }
              }
            ],
            inquiry: {
              q: { en: "Why do Sayana (tropical) and Nirayana (sidereal) longitudes drift apart by ~1° every 71.6 years?", hi: "सायन (Tropical) और निरयण (Sidereal) देशांतर प्रति ७१.६ वर्षों में लगभग १° अलग क्यों हो जाते हैं?" },
              options: [
                { en: "Lunisolar gravitational torque causes Earth's rotational axis to precess westward along a 25,772-year cone.", hi: "सूर्य व चंद्रमा के गुरुत्वीय बल-आघूर्ण से पृथ्वी का घूर्णन अक्ष २५,७७२ वर्षों के शंकु पर अयन-गति (Precession) करता है।" },
                { en: "Because stars accelerate away faster than the Sun.", hi: "क्योंकि तारे सूर्य की तुलना में तेज़ी से दूर भाग रहे हैं।" }
              ],
              answer: 0,
              rationale: { en: "Axial precession shifts the vernal equinox backward against the fixed zodiacal backdrop (Ayanamsha).", hi: "अक्षीय अयन-गति के कारण वसंत संपात स्थिर नक्षत्रों की पृष्ठभूमि पर पीछे खिसकता है।" }
            }
          },
          phd: {
            thesis: {
              en: "At the scholarly PhD frontier, Khagolshastra tackles historical discrepancies in the rate of precession (Munjaala's Ayanacalana vs. Suryasiddhanta's trepidation model oscillating ±27°), parallax-corrected solar eclipse visibility (Lambana & Nati spherical vectors), and Nilakantha Somayaji's 1500 CE Tantrasangraha quasi-heliocentric planetary model—where Mercury, Venus, Mars, Jupiter, and Saturn orbit the Mean Sun, which in turn orbits Earth (geometrically equivalent to the Tychonic system, a century before Tycho Brahe).",
              hi: "पीएचडी शोध स्तर पर खगोलशास्त्र मुंजाल के अयनांश-चलन बनाम सूर्यसिद्धान्त के दोलन (Trepidation ±२७°) मॉडल, सूर्य ग्रहण के लंबन व नति सदिशों तथा नीलकंठ सोमयाजी (१५०० ई.) के 'तंत्रसंग्रह' ग्रह-मॉडल का अध्ययन करता है—जिसमें बुध, शुक्र, मंगल, गुरु और शनि मध्य-सूर्य की परिक्रमा करते हैं और सूर्य पृथ्वी की (टाइको ब्राहे से एक शताब्दी पूर्व)।"
            },
            formula: {
              expr: "tan(α) = (cos ε · sin λ) / cos λ   |   π_rel = π_Moon − π_Sun  (Horizontal Parallax)",
              note: { en: "Spherical astrometric transformation & differential eclipse parallax correction.", hi: "गोलीय खगोल-मापन रूपांतरण तथा ग्रहण का सापेक्ष लंबन (Parallax) संशोधन।" }
            },
            pillars: [
              {
                title: { en: "1. Nilakantha's Heliocentrically Nested Epicycles", hi: "१. नीलकंठ का सूर्य-केंद्रित ग्रह-संयोजन" },
                body: { en: "Nilakantha realized that for both superior and inferior planets, the anomaly term (Shighrocca) physically represents Earth–Sun orbital geometry rather than separate epicycles.", hi: "नीलकंठ ने पहचाना कि सभी ग्रहों का शीघ्रोच्च वास्तव में सूर्य की परिक्रमा करने वाली कक्षीय ज्यामिति है।" }
              },
              {
                title: { en: "2. Paramesvara's Drgganita Observational Calibration", hi: "२. परमेश्वर की दृग्गणित प्रत्यक्ष-सुधार प्रणाली" },
                body: { en: "Observing eclipses for 55 years along the Malabar coast, Paramesvara (1431 CE) recalibrated Siddhantic constants so theoretical tables matched sky measurements.", hi: "परमेश्वर ने ५५ वर्षों तक ग्रहणों का प्रत्यक्ष वेध कर प्राचीन सारणियों को आकाश के वास्तविक प्रेक्षणों से मिलाया।" }
              }
            ],
            inquiry: {
              q: { en: "What astronomical innovation did Nilakantha Somayaji introduce in Tantrasangraha (1500 CE) for superior planets?", hi: "नीलकंठ सोमयाजी ने १५०० ई. में 'तंत्रसंग्रह' में बाह्य ग्रहों (मंगल, गुरु, शनि) के लिए क्या क्रांतिकारी सुधार किया?" },
              options: [
                { en: "He unified interior and exterior planets by placing all five planets in orbits centered on the Mean Sun.", hi: "उन्होंने बुध-शुक्र तथा मंगल-गुरु-शनि सभी पाँच ग्रहों को मध्य-सूर्य की परिक्रमा में एकीकृत कर दिया।" },
                { en: "He replaced circular orbits with cubic parabolas.", hi: "उन्होंने वृत्ताकार कक्षाओं को घनाकार परवलय से बदल दिया।" }
              ],
              answer: 0,
              rationale: { en: "This eliminated Ptolemy's artificial equant asymmetry and solved long-standing latitude errors in Venus and Mercury.", hi: "इससे टॉलमी की कृत्रिम असमानता समाप्त हुई और बुध-शुक्र के अक्षांश विक्षेप की त्रुटियाँ दूर हुईं।" }
            }
          }
        }
      },

      {
        id: "siddhanta",
        realm: "cosmos",
        glyph: "☸",
        colorVar: "--chart-1",
        orbitRing: 2,
        angle: 2.65,
        labType: "khagol-astrolabe",
        title: { en: "Siddhanta Canons", hi: "सिद्धान्त शास्त्र (सूर्यसिद्धान्त आदि)" },
        subtitle: { en: "Surya Siddhanta, Brahmagupta, Bhaskara II & Tatkalika Gati", hi: "सूर्यसिद्धान्त, ब्रह्मगुप्त शून्य-गणित व भास्कराचार्य कलन" },
        essence: {
          en: "Axiomatic Indian mathematical-astronomical treatises from Zero to early calculus.",
          hi: "शून्य के नियमों से लेकर तात्कालिक गति (प्रारंभिक कलन) तक के भारतीय सिद्धान्त ग्रंथ।"
        },
        connections: [
          { targetId: "khagolshastra", bridge: { en: "Siddhantas provide the algorithmic engine computing Nakshatra & planetary positions", hi: "सिद्धान्त ग्रंथ खगोलीय स्थिति निकालने के गणितीय एल्गोरिद्म प्रदान करते हैं" } },
          { targetId: "mathematics", bridge: { en: "Chakravala Pell-equation solver & Tatkalika Gati derivatives", hi: "चक्रवाल विधि व भास्कराचार्य के तात्कालिक अवकलन" } }
        ],
        levels: {
          student: {
            thesis: {
              en: "In Indian scholarly tradition, a 'Siddhanta' (literally 'established end/conclusion') is a complete mathematical-astronomical canon computing planetary positions from cosmic creation (Mahayuga) down to a single day using trigonometry and algebra. Key milestones include Aryabhatiya (499 CE), Surya Siddhanta, Brahmagupta's Brahmasphutasiddhanta (628 CE — codifying arithmetic with Zero & negative numbers), and Bhaskara II's Siddhanta Shiromani (1150 CE).",
              hi: "'सिद्धान्त' (सिद्ध + अंत = प्रमाणित निष्कर्ष) वे पूर्ण गणितीय-खगोलीय ग्रंथ हैं जो महायुग से लेकर प्रतिदिन की ग्रह-स्थिति की गणना करते हैं। इनमें आर्यभटीय (४९९ ई.), सूर्यसिद्धान्त, ब्रह्मगुप्त का ब्राह्मस्फुटसिद्धान्त (६२८ ई. — शून्य व ऋणात्मक संख्याओं के नियम) तथा भास्कराचार्य का सिद्धान्त शिरोमणि (११५० ई.) प्रमुख हैं।"
            },
            formula: {
              expr: "a − a = 0,   a + 0 = a,   (−a)(−b) = +ab   (Brahmagupta, 628 CE)",
              note: { en: "First explicit algebraic rules treating zero and negative numbers as full citizens.", hi: "शून्य और ऋणात्मक संख्याओं को पूर्ण गणितीय दर्जा देने वाले विश्व के प्रथम नियम।" }
            },
            pillars: [
              {
                title: { en: "1. Aryabhata's Half-Chord Sine (Jya)", hi: "१. आर्यभट की 'ज्या' (Sine) तालिका" },
                body: { en: "Instead of Greek full chords, Aryabhata introduced the half-chord (Ardha-jya → Arabic jiba → Latin sinus → modern Sine), using R = 3438 arcminutes.", hi: "यूनानी पूर्ण-जीवा के स्थान पर आर्यभट ने अर्ध-ज्या (जिससे आधुनिक Sine शब्द बना) और R = 3438 त्रिज्या-मान का प्रयोग किया।" }
              },
              {
                title: { en: "2. Ahargana (Continuous Day Count)", hi: "२. अहर्गण (सतत दिन-गणना)" },
                body: { en: "Siddhantas convert any calendar date into an exact integer day-count (Ahargana) since Kaliyuga epoch—identical in logic to modern Julian Day Numbers.", hi: "सिद्धान्त किसी भी तिथि को युग-आरंभ से बीते कुल दिनों (अहर्गण) में बदलते हैं—जो आधुनिक जूलियन डे नंबर के समान है।" }
              }
            ],
            inquiry: {
              q: { en: "Which 7th-century Siddhantic mathematician first formalized arithmetic operations on Zero and negative numbers?", hi: "७वीं शताब्दी के किस सिद्धान्त गणितज्ञ ने सर्वप्रथम शून्य और ऋणात्मक संख्याओं के बीजगणितीय नियम लिखे?" },
              options: [
                { en: "Brahmagupta in Brāhmasphuṭasiddhānta (628 CE)", hi: "ब्रह्मगुप्त ने ब्राह्मस्फुटसिद्धान्त (६२८ ई.) में" },
                { en: "Euclid in Elements", hi: "यूक्लिड ने एलिमेंट्स में" }
              ],
              answer: 0,
              rationale: { en: "Chapter 18 (Kuttakadhyaya) of Brahmasphutasiddhanta explicitly treats positive ('fortune'), negative ('debt'), and zero arithmetic.", hi: "ब्रह्मगुप्त ने धन (सकारात्मक), ऋण (नकारात्मक) और शून्य के जोड़, घटाव व गुणा के सटीक नियम दिए।" }
            }
          },
          master: {
            thesis: {
              en: "Siddhantic planetary models synthesize Keplerian elliptical asymmetry centuries before Kepler via dual corrections: Manda-samskara (equation of center, mimicking eccentricity with a pulsating epicycle!) and Shighra-samskara (converting heliocentric to geocentric perspective). In algebra, Brahmagupta–Bhaskara's Chakravala algorithm solves x² − Ny² = 1 (Pell's equation) for monstrous N like N = 61 (yielding x = 1,766,319,049; y = 226,153,980) centuries before Euler and Lagrange.",
              hi: "सिद्धान्त ग्रंथ दीर्घवृत्ताकार कक्षीय असमानता को 'मंद-संस्कार' (जिसमें स्पंदनशील अधिचक्र से दीर्घवृत्त का प्रभाव उत्पन्न होता है!) और 'शीघ्र-संस्कार' से हल करते हैं। बीजगणित में ब्रह्मगुप्त-भास्कर की 'चक्रवाल विधि' x² − Ny² = 1 जैसे जटिल समीकरणों (जैसे N = 61 का अरबों में उत्तर) को ऑयलर-लाग्रांज से सदियों पहले हल करती थी।"
            },
            formula: {
              expr: "x² − N y² = 1   (Cakravāla Cyclic Solver)   |   sin(θ ± Δθ) ≈ sin θ ± Δθ · cos θ",
              note: { en: "Brahmagupta-Bhaskara Chakravala identity & second-order sine-difference calculus.", hi: "चक्रवाल वर्ग-प्रकृति समीकरण तथा ज्या के अंतर द्वारा अवकलन।" }
            },
            pillars: [
              {
                title: { en: "1. Pulsating Epicycle Geometry", hi: "१. विषम स्पंदनशील अधिचक्र (Manda Paridhi)" },
                body: { en: "Noticeably, the Suryasiddhanta varies epicycle circumference with anomaly (sin θ) so its resulting orbit closely approximates an ellipse with a focus shift.", hi: "सूर्यसिद्धान्त में अधिचक्र की परिधि ग्रह की स्थिति के अनुसार घटती-बढ़ती है, जिससे कक्षा दीर्घवृत्त के अत्यंत निकट आ जाती है।" }
              },
              {
                title: { en: "2. Kuttaka (Modular Linear Diophantine Solver)", hi: "२. कुट्टक विधि (मॉड्यूलर समीकरण हल)" },
                body: { en: "Using Euclidean remainders (Kuttaka = 'pulverizer'), Siddhantas solve planetary conjunction cycles ax + c = by in integer days.", hi: "यूक्लिडियन शेषफल विधि से ग्रह-युति काल निकालने हेतु कुट्टक एल्गोरिद्म का प्रयोग होता था।" }
              }
            ],
            inquiry: {
              q: { en: "Why did Siddhantic astronomers vary the size of the Manda epicycle across the orbit?", hi: "सिद्धान्त आचार्यों ने कक्षा के दौरान 'मंद-परिधि' (Epicycle) के आकार को परिवर्तनीय क्यों बनाया?" },
              options: [
                { en: "To match observed planetary speeds accurately, effectively approximating an elliptical Keplerian orbit with circular trigonometry.", hi: "प्रेक्षित ग्रह-वेग को सटीक मिलाने के लिए—जिससे वृत्तीय त्रिकोणमिति द्वारा ही दीर्घवृत्ताकार कक्षा का सटीक सन्निकटन हो सका।" },
                { en: "Because planets physically expand in summer.", hi: "क्योंकि गर्मियों में ग्रह भौतिक रूप से बड़े हो जाते हैं।" }
              ],
              answer: 0,
              rationale: { en: "A fixed circle at uniform speed fails near apogee/perigee; varying the epicycle circumference yields the correct 2nd-order elliptical anomaly.", hi: "स्थिर वृत्त से मंदोच्च व नीच पर त्रुटि आती थी; परिवर्तनीय परिधि से दीर्घवृत्त का द्वितीय-क्रम सन्निकटन प्राप्त हुआ।" }
            }
          },
          phd: {
            thesis: {
              en: "In Siddhanta Shiromani (Grahaganita, 1150 CE), Bhaskara II explicitly formulated Tatkalika Gati (instantaneous velocity) via the differential identity δ(sin θ) = cos θ · δθ, noting that at the extreme maximum of a planet's anomaly, instantaneous velocity vanishes—a clear precursor to Rolle's Theorem and differential calculus! Furthermore, Bhaskara's Goladhyaya derives the surface area and volume of a sphere by slicing it into infinitesimal latitudinal rings and integrating via trigonometric summation.",
              hi: "सिद्धान्त शिरोमणि (११५० ई.) में भास्कराचार्य द्वितीय ने 'तात्कालिक गति' (Instantaneous Velocity) का सूत्र δ(sin θ) = cos θ · δθ स्पष्ट रूप से सिद्ध किया और कहा कि परम फल के चरम बिंदु पर तात्कालिक गति शून्य होती है—जो रोले प्रमेय (Rolle's Theorem) व अवकल कलन का प्रत्यक्ष पूर्वगामी है। गोलाध्याय में उन्होंने गोले को सूक्ष्म वलयों में काटकर समाकलन से पृष्ठीय क्षेत्रफल व आयतन सिद्ध किया।"
            },
            formula: {
              expr: "y' − y = (koti · Δθ) / R   ⇒   d(sin θ)/dθ = cos θ   |   Bhāskara II: Tatkālika Gati = 0 at extremum",
              note: { en: "Bhaskara II's infinitesimal differential of sine & vanishing derivative at extrema (1150 CE).", hi: "भास्कराचार्य का ज्या-अवकलन तथा चरम बिंदु पर शून्य अवकलज नियम (११५० ई.)।" }
            },
            pillars: [
              {
                title: { en: "1. Bhaskara's Khahara (Division by Zero Intuition)", hi: "१. भास्कर का 'खहर' (शून्य-भाजक व अनंत)" },
                body: { en: "In Bijaganita, Bhaskara II characterized a/0 as 'Khahara' (infinite quantity, Ananta Rashi) invariant under finite additions—analogous to the projective point at infinity.", hi: "बीजगणित में भास्कर ने a/0 को 'खहर' (अनंत राशि) कहा, जिसमें सीमित संख्या जोड़ने-घटाने से परिवर्तन नहीं होता।" }
              },
              {
                title: { en: "2. Yuktibhasha (1530 CE): First Calculus Proof Text", hi: "२. युक्तिभाषा (१५३० ई.): प्रथम कलन-प्रमाण ग्रंथ" },
                body: { en: "Jyeshthadeva's Malayalam/Sanskrit treatise gives full geometric proofs for power-series integration ∫ x^k dx = x^{k+1}/(k+1) using finite-difference summation limits.", hi: "ज्येष्ठदेव की युक्तिभाषा में अनंत श्रेणियों व ∫ x^k dx के पूर्ण ज्यामितीय प्रमाण दर्ज हैं।" }
              }
            ],
            inquiry: {
              q: { en: "In Siddhanta Shiromani, why did Bhaskara II distinguish 'Sthula-gati' (mean daily motion) from 'Tatkalika-gati'?", hi: "सिद्धान्त शिरोमणि में भास्कराचार्य ने 'स्थूल गति' और 'तात्कालिक गति' में अंतर क्यों किया?" },
              options: [
                { en: "Because true planetary velocity varies continuously every instant; only an infinitesimal time-differential Δt → 0 captures exact instantaneous speed at any moment.", hi: "क्योंकि ग्रह का वेग प्रत्येक क्षण बदलता है; किसी एक क्षण का सटीक वेग जानने हेतु सूक्ष्मतम समय अंतराल (अवकलन) आवश्यक है।" },
                { en: "Because planets only move once per month.", hi: "क्योंकि ग्रह महीने में केवल एक बार चलते हैं।" }
              ],
              answer: 0,
              rationale: { en: "Bhaskara needed instantaneous velocity for exact eclipse contact times and stationary retrogrades—driving him directly to differential calculus.", hi: "ग्रहण के सटीक स्पर्श-काल व वक्री बिंदु ज्ञात करने के लिए उन्होंने तात्कालिक अवकलन का आविष्कार किया।" }
            }
          }
        }
      },

      {
        id: "geology",
        realm: "cosmos",
        glyph: "△",
        colorVar: "--chart-3",
        orbitRing: 2,
        angle: 4.0,
        labType: "spacetime-geology",
        title: { en: "Geology & Deep Planetary Time", hi: "भूविज्ञान एवं महा-भू-काल" },
        subtitle: { en: "Plate Tectonics, Geochronology, Mantle Convection & Mass Extinctions", hi: "प्लेट विवर्तनिकी, रेडियोमीट्रिक काल-मापन व महा-विलुप्तियाँ" },
        essence: {
          en: "Reading 4.54 billion years of planetary memory written in zircon crystals and tectonic strata.",
          hi: "ज़िरकॉन क्रिस्टल व भू-परतों में अंकित ४.५४ अरब वर्ष के पृथ्वी-इतिहास का वाचन।"
        },
        connections: [
          { targetId: "chemistry", bridge: { en: "Silicate mineral crystal lattices & carbonate-silicate weathering equilibria", hi: "सिलिकेट खनिज जाल व कार्बोनेट-सिलिकेट अपक्षय संतुलन" } },
          { targetId: "biology", bridge: { en: "Oxygenation events & 5 Phanerozoic mass extinctions drive macroevolution", hi: "ऑक्सीजन क्रांति व ५ महा-विलुप्तियाँ जैव-विकास की दिशा बदलती हैं" } }
        ],
        levels: {
          student: {
            thesis: {
              en: "Earth is a dynamic heat engine, not a static rock. Radioactivity and primordial accretion heat drive slow convection in the silicate mantle, moving rigid lithospheric plates at centimeters per year—raising the Himalayas (India–Eurasia collision), carving ocean trenches, and recycling crust. Deep time spans 4.54 billion years, divided into Hadean, Archean, Proterozoic, and Phanerozoic eons.",
              hi: "पृथ्वी कोई स्थिर चट्टान नहीं, बल्कि एक गतिशील ऊष्मा-इंजन है। रेडियोधर्मी क्षय से मेंटल में संवहन धाराएँ चलती हैं जो लिथोस्फेरिक प्लेटों को प्रति वर्ष कुछ सेंटीमीटर खिसकाती हैं—इसी भारतीय-यूरेशियाई प्लेट की टक्कर से हिमालय उठा। पृथ्वी का इतिहास ४.५४ अरब वर्षों का है।"
            },
            formula: {
              expr: "N(t) = N₀ · e^{−λt}   |   Himalayan Collision Velocity ≈ 4–5 cm/year",
              note: { en: "Exponential radiometric decay clock & active Indian plate convergence.", hi: "रेडियोधर्मी काल-निर्धारण घड़ी तथा भारतीय प्लेट की वर्तमान गति।" }
            },
            pillars: [
              {
                title: { en: "1. The Rock Cycle & Three Rock Families", hi: "१. शैल चक्र एवं तीन चट्टान वर्ग" },
                body: { en: "Igneous rocks crystallize from magma; sedimentary strata archive ancient oceans and fossils; metamorphic rocks recrystallize under deep crustal pressure and heat.", hi: "आग्नेय, अवसादी (जो जीवाश्म व प्राचीन समुद्रों का अभिलेख हैं) और कायांतरित शैल निरंतर रूपांतरित होते रहते हैं।" }
              },
              {
                title: { en: "2. Stratigraphy & Steno's Superposition", hi: "२. स्तरीकरण व अध्यारोपण सिद्धांत" },
                body: { en: "In undisturbed sequences, older layers lie beneath younger ones; cross-cutting faults and zircon dates anchor relative strata to absolute millions of years.", hi: "अविचलित भू-परतों में निचली परतें पुरानी होती हैं, जिन्हें ज़िरकॉन क्रिस्टल की आयु से सटीक करोड़ों वर्षों में बाँधा जाता है।" }
              }
            ],
            inquiry: {
              q: { en: "How did the Himalayas rise more than 8 kilometers above sea level?", hi: "हिमालय पर्वत समुद्र तल से ८ किलोमीटर से अधिक ऊँचा कैसे उठा?" },
              options: [
                { en: "Continental–continental collision as the fast-moving Indian plate subducted beneath Eurasia ~50 million years ago.", hi: "लगभग ५ करोड़ वर्ष पूर्व भारतीय महाद्वीपीय प्लेट के यूरेशियाई प्लेट से टकराने व वलन (Folding) के कारण।" },
                { en: "Because ocean water evaporated permanently.", hi: "क्योंकि समुद्र का सारा पानी भाप बनकर उड़ गया।" }
              ],
              answer: 0,
              rationale: { en: "Buoyant continental crust resists deep subduction, buckling upward into the Tibetan plateau and Himalayan thrust belts—confirmed by marine limestone fossils at Everest's summit!", hi: "एवरेस्ट के शिखर पर पाए गए समुद्री जीवाश्म सिद्ध करते हैं कि प्राचीन टेथिस सागर का तल वलन होकर ऊपर उठा।" }
            }
          },
          master: {
            thesis: {
              en: "In geochronology, Uranium-Lead (²³⁸U → ²⁰⁶Pb, t₁/₂ = 4.47 Gyr; ²³⁵U → ²⁰⁷Pb) inside chemically resilient Zircon (ZrSiO₄) crystals provides two independent internal clocks (Concordia diagram) verifying zero lead loss—dating Earth's oldest surviving minerals to 4.404 Ga (Jack Hills). Simultaneously, Earth maintains long-term habitability via the Walker Carbonate–Silicate Thermostat: warmer climates accelerate silicate rock weathering, drawing down atmospheric CO₂.",
              hi: "भू-कालानुक्रमिकी में ज़िरकॉन (ZrSiO₄) क्रिस्टल के भीतर दो स्वतंत्र यूरेनियम-लेड घड़ियाँ (²³⁸U और ²³⁵U) कॉनकॉर्डिया वक्र द्वारा ४.४०४ अरब वर्ष पुराने खनिजों की सटीक आयु सिद्ध करती हैं। साथ ही पृथ्वी की दीर्घकालिक अनुकूल जलवायु 'कार्बोनेट-सिलिकेट भू-तापनियंत्रक' से संतुलित रहती है जहाँ अधिक ताप चट्टानी अपक्षय बढ़ाकर CO₂ सोख लेता है।"
            },
            formula: {
              expr: "CaSiO₃ + CO₂ ⟶ CaCO₃ + SiO₂   (Weathering CO₂ Sink)   |   t = (1/λ) ln(1 + ²⁰⁶Pb/²³⁸U)",
              note: { en: "Planetary carbon-silicate climate thermostat & U-Pb radiometric age equation.", hi: "ग्रह का कार्बन-सिलिकेट जलवायु थर्मोस्टेट तथा U-Pb आयु समीकरण।" }
            },
            pillars: [
              {
                title: { en: "1. Mantle Rheology & Seismic Tomography", hi: "१. मेंटल विरूपण व भूकंपीय टोमोग्राफी" },
                body: { en: "P-waves and S-wave shadow zones mapped Earth's liquid outer core (S-waves cannot propagate through liquids) and subducted cold slab graveyards at 2,900 km depth.", hi: "S-तरंगों के छाया क्षेत्र से सिद्ध हुआ कि पृथ्वी का बाह्य क्रोड द्रव है; भूकंपीय टोमोग्राफी डूबी हुई प्राचीन प्लेटों को दिखाती है।" }
              },
              {
                title: { en: "2. Paleomagnetism & Geodynamo Reversals", hi: "२. पुरा-चुंबकत्व व भू-डायनेमो व्युत्क्रमण" },
                body: { en: "Magnetite grains in cooling mid-ocean ridge basalt freeze Earth's magnetic polarity, creating symmetric barcode stripes proving seafloor spreading.", hi: "मध्य-महासागरीय कटक पर ठंडे होते बेसाल्ट में जमे चुंबकीय पट्टे समुद्र-तल प्रसार का अकाट्य प्रमाण देते हैं।" }
              }
            ],
            inquiry: {
              q: { en: "Why does Uranium-Lead (U-Pb) dating in Zircon reject false ages caused by partial thermal resetting?", hi: "ज़िरकॉन में U-Pb काल-मापन आंशिक तापीय त्रुटि को कैसे पकड़ लेता है?" },
              options: [
                { en: "It compares two distinct decay chains (²³⁸U and ²³⁵U); true closed-system ages lie squarely on the Concordia curve.", hi: "यह दो अलग क्षय श्रृंखलाओं (²³⁸U व ²³⁵U) की तुलना करता है; केवल अबाधित शुद्ध आयु ही कॉनकॉर्डिया वक्र पर पड़ती है।" },
                { en: "Because zircon melts at room temperature.", hi: "क्योंकि ज़िरकॉन कमरे के तापमान पर पिघल जाता है।" }
              ],
              answer: 0,
              rationale: { en: "Discordant samples fall off the Concordia curve along a chord whose upper/lower intercepts reveal both crystallization and metamorphism ages!", hi: "असमान मान एक सीधी रेखा (Discordia) बनाते हैं जिसके दोनों सिरे क्रिस्टलीकरण और कायांतरण दोनों का समय बता देते हैं।" }
            }
          },
          phd: {
            thesis: {
              en: "At the PhD geodynamics frontier, Large Low-Shear-Velocity Provinces (LLSVPs) at the core–mantle boundary (D'' layer) appear to anchor deep mantle plumes (such as the Deccan Traps flood basalts ~66 Ma) that coupled with the Chicxulub bolide impact to trigger the K-Pg mass extinction. High-pressure mineral physics investigates the Bridgmanite → Post-Perovskite phase transition at ~125 GPa, while δ¹⁸O and Δ⁴⁷ clumped-isotope paleothermometry reconstructs Archean ocean temperatures and Snowball Earth deglaciations.",
              hi: "पीएचडी भू-गतिकी स्तर पर क्रोड-मेंटल सीमा (D'' परत) पर स्थित विशाल LLSVP क्षेत्र गहरे मेंटल प्लूम (जैसे ६.६ करोड़ वर्ष पूर्व दक्कन ट्रैप लावा विस्फोट) को जन्म देते हैं, जिन्होंने क्षुद्रग्रह प्रभाव के साथ मिलकर K-Pg महा-विलुप्ति रची। उच्च-दाब खनिज भौतिकी १२५ GPa पर ब्रिजमैनाइट-पोस्ट-पेरोवस्काइट चरण परिवर्तन तथा क्लम्प्ड-आइसोटोप भू-तापमापन का अध्ययन करती है।"
            },
            formula: {
              expr: "Ra = (ρ g α ΔT d³) / (κ η) > Ra_c   |   δ¹⁸O = [(¹⁸O/¹⁶O)_sample / (¹⁸O/¹⁶O)_VSMOW − 1] × 1000",
              note: { en: "Mantle Rayleigh convection threshold & oxygen isotope paleoclimate proxy.", hi: "मेंटल संवहन रेले संख्या तथा ऑक्सीजन समस्थानिक पुरा-जलवायु सूत्र।" }
            },
            pillars: [
              {
                title: { en: "1. Bridgmanite & Core-Mantle Thermal Boundary", hi: "१. ब्रिजमैनाइट व क्रोड-मेंटल सीमा" },
                body: { en: "Bridgmanite ((Mg,Fe)SiO₃) comprises ~38% of Earth's entire volume; its transition to Post-Perovskite alters thermal conductivity and geodynamo heat flux.", hi: "पृथ्वी के कुल आयतन का ~३८% हिस्सा ब्रिजमैनाइट खनिज है; इसका चरण-परिवर्तन पृथ्वी के चुंबकीय डायनेमो के ऊष्मा प्रवाह को प्रभावित करता है।" }
              },
              {
                title: { en: "2. Deccan Traps LIP & Carbon-Cycle Perturbation", hi: "२. दक्कन ट्रैप्स महा-लावा व कार्बन चक्र संकट" },
                body: { en: "High-precision U-Pb CA-ID-TIMS dating resolves eruptive pulses of >10⁶ km³ basalt across western India within ~800 kyr around the K-Pg boundary.", hi: "पश्चिमी भारत के दक्कन ट्रैप्स में लाखों घन किमी लावा विस्फोट की सटीक आयु K-Pg विलुप्ति सीमा के साथ जटिल रूप से जुड़ी है।" }
              }
            ],
            inquiry: {
              q: { en: "What is the primary mantle mineral making up most of Earth's lower mantle (660–2900 km)?", hi: "पृथ्वी के निचले मेंटल (६६०–२९०० किमी) का अधिकांश भाग किस उच्च-दाब खनिज से बना है?" },
              options: [
                { en: "Bridgmanite ((Mg,Fe)SiO₃ silicate perovskite)", hi: "ब्रिजमैनाइट ((Mg,Fe)SiO₃ सिलिकेट पेरोवस्काइट)" },
                { en: "Surface quartz (α-SiO₂)", hi: "सतही क्वार्ट्ज़ (α-SiO₂)" }
              ],
              answer: 0,
              rationale: { en: "Under >24 GPa pressure, ringwoodite breaks down into bridgmanite + ferropericlase, making bridgmanite Earth's most abundant mineral.", hi: "२४ GPa से अधिक दाब पर रिंगवुडाइट ब्रिजमैनाइट में बदल जाता है, जो पृथ्वी का सबसे प्रचुर खनिज है।" }
            }
          }
        }
      }
    ];

    // Synthesis Matrix (Grand Cross-Domain Isomorphisms)
    export const SYNTHESIS_THREADS = [
      {
        title: { en: "Quantum Measurement ↔ Vedantic Observer-Observed Cut", hi: "क्वांटम मापन सीमा ↔ वेदांत का दृग्-दृश्य विवेक" },
        domains: ["quantum", "human-mind", "philosophy"],
        summary: {
          en: "Von Neumann's movable Heisenberg Cut separates observed quantum state from classical observer; Advaita Vedanta's Drg-Drishya Viveka systematically shifts every objectifiable thought, sensation, and ego into 'the seen' (Drishya), revealing pure awareness as invariant witness.",
          hi: "वॉन न्यूमान का 'हाइज़ेनबर्ग कट' प्रेक्षित क्वांटम तंत्र को प्रेक्षक से अलग करता है; वेदांत का दृग्-दृश्य विवेक प्रत्येक विचार व इंद्रिय अनुभव को 'दृश्य' की श्रेणी में रखकर अपरिवर्तनीय साक्षी को उजागर करता है।"
        }
      },
      {
        title: { en: "Kerala School Infinite Series ↔ Newtonian Calculus", hi: "केरल गणित अनंत श्रेणी ↔ आधुनिक अवकल-समाकल कलन" },
        domains: ["siddhanta", "mathematics", "khagolshastra"],
        summary: {
          en: "Driven by precision eclipse timing and astronomical sine tables, Madhava (c. 1380) and Bhaskara II (1150) independently discovered infinitesimal differentials, Taylor power series for π/sin/cos, and asymptotic remainder acceleration centuries before Europe.",
          hi: "ग्रहण की सटीक गणना हेतु भास्कराचार्य (११५०) और माधव (१३८०) ने यूरोप से सदियों पहले तात्कालिक अवकलन और π, sin, cos की अनंत श्रेणियाँ सिद्ध कीं।"
        }
      },
      {
        title: { en: "Free Energy Principle ↔ Pratītyasamutpāda", hi: "फ्री एनर्जी सिद्धांत ↔ बौद्ध प्रतीत्यसमुत्पाद" },
        domains: ["psychology", "science", "philosophy"],
        summary: {
          en: "Karl Friston's Active Inference models selfhood not as a fixed substance, but as a dynamic statistical boundary (Markov blanket) co-arising with environment—resonating with Nagarjuna's emptiness of intrinsic essence (Svabhava-Shunyata).",
          hi: "कार्ल फ्रिस्टन का एक्टिव इन्फ़रेंस 'स्व' को कोई स्थायी तत्व नहीं बल्कि पर्यावरण के साथ सह-उत्पन्न सांख्यिकीय सीमा मानता है—जो नागार्जुन की निःस्वभावता से मेल खाता है।"
        }
      },
      {
        title: { en: "Noether Symmetries ↔ Standard Model Gauge Unification", hi: "नोदर सममिति प्रमेय ↔ मानक मॉडल गेज एकीकरण" },
        domains: ["physics", "mathematics", "quantum"],
        summary: {
          en: "Conservation of energy, momentum, and electric charge are not arbitrary decrees; Emmy Noether proved every continuous mathematical symmetry of Lagrangian action generates a physical conservation law.",
          hi: "ऊर्जा, संवेग और आवेश संरक्षण कोई संयोग नहीं; एमी नोदर ने सिद्ध किया कि गणितीय क्रिया की प्रत्येक सतत सममिति एक भौतिक संरक्षण नियम उत्पन्न करती है।"
        }
      },
      {
        title: { en: "Precessional Archaeoastronomy ↔ Sidereal Astrometry", hi: "अयन-आधारित पुरातत्व खगोल ↔ आधुनिक तारकीय मापन" },
        domains: ["ancient", "khagolshastra", "universe"],
        summary: {
          en: "Earth's 25,772-year axial wobble turns Vedic Nakshatra horizon references (Krittika, Rohini, Dhanishtha) into precision celestial clocks allowing cross-verification of ancient strata against modern orbital ephemerides.",
          hi: "पृथ्वी का २५,७७२ वर्षीय अक्षीय डोलन वैदिक नक्षत्र संदर्भों को एक सटीक आकाशीय घड़ी बना देता है।"
        }
      },
      {
        title: { en: "Deccan Mantle Plumes ↔ Carbon-Silicate Biosphere", hi: "दक्कन मेंटल प्लूम ↔ कार्बन-सिलिकेट जीवमंडल" },
        domains: ["geology", "chemistry", "biology"],
        summary: {
          en: "Deep core-mantle plumes reshape atmospheric CO₂ and trigger extinctions, while chemical silicate weathering and biological photosynthesis pull carbon back into limestone—uniting geochemistry and evolution across billions of years.",
          hi: "गहरे मेंटल प्लूम वायुमंडलीय CO₂ व महा-विलुप्तियाँ लाते हैं, जबकि सिलिकेट अपक्षय व प्रकाश-संश्लेषण कार्बन को संतुलित कर जीवन को सुरक्षित रखते हैं।"
        }
      }
    ];

    // =========================================================================
    // 2. APPLICATION STATE & ACCESSIBILITY / THEME HELPERS
    // =========================================================================
    

    

    

    

    
    export const EXPANSIONS = {"human-mind":{"lexicon":[{"term":"Antaḥkaraṇa (अंतःकरण)","def":{"en":"The fourfold inner cognitive instrument in Sāṃkhya-Vedānta comprising Manas (sensory synthesis), Buddhi (discernment), Ahaṅkāra (ego-boundary), and Citta (memory-impression store).","hi":"सांख्य-वेदांत का चतुष्पाद आंतरिक यंत्र: मन (संवेदी संकलन), बुद्धि (निर्णय), अहंकार (मैं-सीमा) और चित्त (संस्कार-भंडार)।"}},{"term":"Vāsanā / Saṃskāra (वासना / संस्कार)","def":{"en":"Latent affective-behavioral memory traces etched by repeated experience that bias future perception and reaction beneath conscious awareness.","hi":"बार-बार के अनुभव से बने सूक्ष्म मानसिक संस्कार जो सचेत विचार से पहले ही प्रतिक्रिया और धारणा को मोड़ते हैं।"}},{"term":"Markov Blanket (मार्कोव ब्लैंकेट)","def":{"en":"Statistical boundary of sensory and active states separating an organism's internal neural model from the external environment in Active Inference.","hi":"एक्टिव इन्फ़रेंस में संवेदी व सक्रिय अवस्थाओं की सांख्यिकीय सीमा जो जीव के आंतरिक मॉडल को बाह्य जगत से अलग करती है।"}},{"term":"Turīya (तुरीय)","def":{"en":"Literally 'the Fourth' — not a fourth state beside waking, dreaming, and deep sleep, but the invariant luminous witness-ground in which all three states appear and dissolve.","hi":"शाब्दिक अर्थ 'चतुर्थ' — जाग्रत, स्वप्न और सुषुप्ति जैसी कोई अन्य अवस्था नहीं, बल्कि वह अपरिवर्तनीय साक्षी अधिष्ठान जिसमें तीनों अवस्थाएँ उदित व विलीन होती हैं।"}}],"sources":["Māṇḍūkya Upaniṣad & Gauḍapāda Kārikā (c. 6th c. CE)","Patañjali — Yoga Sūtras (Vyāsa Bhāṣya)","Bernard Baars & Stanislas Dehaene — Global Neuronal Workspace Theory","Karl Friston — Free Energy Principle & Active Inference (2010–2024)","Giulio Tononi et al. — Integrated Information Theory (IIT 4.0)"],"frontier":{"en":"The Binding & Cessation Paradox: How do millions of spatially distributed cortical neurons firing asynchronously fuse into a single seamless first-person moment ('now'), and why do advanced meditators report lucid awareness persisting through Nirodha-Samāpatti when narrative selfhood and sensory binding temporarily shut down?","hi":"बंधन एवं निरोध का विरोधाभास: करोड़ों अलग-अलग न्यूरॉन की असमान सक्रियता एक एकीकृत 'मैं अभी हूँ' के अनुभव में कैसे जुड़ती है? और गहन ध्यान (निरोध-समापत्ति) में आत्म-कथा और संवेदन बंद होने पर भी स्पष्ट साक्षी-बोध क्यों बना रहता है?"},"levels":{"student":{"monograph":{"en":"When most people say 'my mind,' they picture only the inner voice speaking in sentences right now. Yet modern cognitive neuroscience and classical Indian psychology agree that the verbal narrator is merely the thin surface crest of a vast ocean. Every second, your eyes, ears, skin, and viscera transmit roughly eleven million bits of information to the nervous system, while conscious working memory can deliberately manipulate only a few dozen bits. Most of what shapes your mood, posture, attraction, fear, and sudden intuition occurs below the threshold of awareness.\n\nNotice how cleanly this maps onto three observable daily layers. In Waking Focus (Jāgrat), prefrontal-parietal circuits build a bright workspace where you read equations, plan tomorrow, and override impulses. Beneath it lies the Subconscious Simulator (Svapna / implicit memory), woven from emotional habits, language grammar, motor routines like typing or riding a bicycle, and nightly REM dreams that rehearse threats and creative links. Deeper still operates the Autonomic Unconscious (Suṣupti), regulating heartbeat, immune cascades, hormonal rhythms, and restorative slow-wave sleep without asking permission from your conscious ego.","hi":"जब अधिकांश लोग 'मेरा मन' कहते हैं, तो वे केवल उस आंतरिक आवाज़ की कल्पना करते हैं जो शब्दों में बोल रही होती है। परंतु आधुनिक तंत्रिका-विज्ञान और प्राचीन भारतीय मनोविज्ञान दोनों सहमत हैं कि यह शाब्दिक विचारक एक विशाल महासागर की केवल पतली सतही लहर है। प्रत्येक सेकंड आपकी इंद्रियाँ और आंतरिक अंग लगभग एक करोड़ से अधिक सूचना-बिट तंत्रिका तंत्र को भेजते हैं, जबकि जाग्रत कार्यकारी स्मृति एक बार में केवल कुछ सीमित इकाइयों को ही संभाल पाती है।\n\nइसे तीन स्पष्ट दैनिक परतों में देखा जा सकता है। जाग्रत अवस्था (Jāgrat) में प्रीफ्रंटल-पैरिएटल नेटवर्क एक स्पष्ट मंच बनाता है जहाँ आप तर्क करते हैं और योजना बनाते हैं। इसके नीचे अवचेतन अनुकरण (Svapna / अंतर्निहित स्मृति) चलता है, जहाँ भावनात्मक आदतें, भाषा की बनावट, साइकिल चलाने जैसी कौशल-स्मृतियाँ और रात्रि के स्वप्न रचे जाते हैं। और सबसे गहराई में स्वायत्त अचेतन (Suṣupti) स्थित है, जो हृदयगति, प्रतिरक्षा तंत्र, हार्मोनल लय और गहरी निद्रा में मस्तिष्क-शोधन का संचालन आपके सचेत अहंकार से पूछे बिना करता है।"},"extraPillars":[{"title":{"en":"3. Attention as a Metabolic Gatekeeper","hi":"३. ध्यान: मस्तिष्क का ऊर्जा-द्वारपाल"},"body":{"en":"The human brain weighs ~2% of body mass yet consumes ~20% of resting glucose and oxygen. Selective attention is therefore an evolutionary rationing mechanism: prefrontal circuits amplify task-relevant signals while actively inhibiting background noise through thalamic reticular gating.","hi":"मानव मस्तिष्क शरीर के कुल भार का केवल ~२% होते हुए भी ~२०% ऊर्जा खर्च करता है। इसी कारण ध्यान एक विकासवादी ऊर्जा-नियंत्रण प्रणाली है, जो थैलेमिक गेटिंग द्वारा अनावश्यक शोर को दबाकर महत्वपूर्ण संकेतों को उभारती है।"}},{"title":{"en":"4. Sleep Cycles & Memory Consolidation","hi":"४. निद्रा चक्र एवं स्मृति समेकन"},"body":{"en":"During non-REM slow-wave sleep, hippocampal sharp-wave ripples replay daytime learning to transfer fragile memories into durable neocortical networks. REM sleep then strips harsh emotional charge from memories while linking distant concepts creatively.","hi":"गहरी निद्रा (NREM) के दौरान हिप्पोकैम्पस दिन के अनुभवों को दोहराकर उन्हें नियो-कॉर्टेक्स की स्थायी स्मृति में स्थानांतरित करता है, जबकि REM स्वप्न-अवस्था स्मृतियों से कठोर भावनात्मक बोझ हटाकर नए रचनात्मक संबंध गढ़ती है।"}}]},"master":{"monograph":{"en":"At graduate depth, the static metaphor of 'layers stacked like pancakes' gives way to interacting dynamical brain networks oscillating at distinct frequency bands. Slow delta/theta rhythms (1–8 Hz) coordinate long-range memory retrieval and deep visceral states; alpha oscillations (8–12 Hz) act as functional inhibition gating irrelevant sensory streams; and fast gamma synchrony (30–80 Hz) binds distributed color, motion, sound, and meaning into a unified moment of perception.\n\nCrucially, the classical Sāṃkhya-Yoga model of Antaḥkaraṇa offers a strikingly functional decomposition that complements Menon's Triple-Network Neuroscience. Manas performs raw sensory collation and wavering doubt; Buddhi supplies high-level discriminative valuation; Ahaṅkāra constructs the persistent boundary between 'me' and 'world' (closely tracked by the Default Mode Network's mPFC–PCC hub); and Citta preserves the vast substrate of latent impressions (Saṃskāras) analogous to distributed synaptic weights and Bayesian priors shaped by development and culture.","hi":"स्नातकोत्तर स्तर पर मन की 'ऊपर-नीचे रखी परतों' की सरल छवि के स्थान पर विभिन्न आवृत्तियों पर दोलन करने वाले गतिशील तंत्रिका-नेटवर्कों की समझ आती है। धीमी डेल्टा/थीटा तरंगें (१–८ Hz) दीर्घकालिक स्मृति और गहरी दैहिक अवस्थाओं को जोड़ती हैं; अल्फा तरंगें (८–१२ Hz) अनावश्यक संवेदी शोर को रोकती हैं; और तीव्र गामा समन्वयन (३०–८० Hz) रंग, ध्वनि, गति और अर्थ को एक सचेत क्षण में बांधता है।\n\nइसी के समानांतर, सांख्य-योग का 'अंतःकरण चतुष्टय' आधुनिक मेनन ट्रिपल-नेटवर्क मॉडल के साथ उल्लेखनीय कार्यात्मक साम्य रखता है। मन संवेदी संकलन और विकल्प-संदेह करता है; बुद्धि विवेकपूर्ण निर्णय देती है; अहंकार 'मैं' और 'जगत' की सतत सीमा रचता है (जो डिफ़ॉल्ट मोड नेटवर्क के mPFC–PCC केंद्र से निकटतः जुड़ा है); तथा चित्त सूक्ष्म संस्कारों का विशाल आधार है जो सिनैप्टिक भार और बेजियन पूर्व-धारणाओं (Priors) के समान कार्य करता है।"},"extraPillars":[{"title":{"en":"3. Interoception & The Embodied Self","hi":"३. अंतःसंवेदन (Interoception) व दैहिक आत्म-भाव"},"body":{"en":"The anterior insular cortex continuously integrates heartbeat, breath, gut tension, and thermal tone into a raw feeling of 'being alive.' Emotional states emerge first as bodily predictions before the cortex assigns words such as anger, awe, or anxiety.","hi":"एंटीरियर इंसुलर कॉर्टेक्स हृदयगति, श्वास, पेट के तनाव और शारीरिक ऊष्मा को निरंतर जोड़कर 'जीवित होने' की मूल अनुभूति बनाता है; भाषा और नाम बाद में जुड़ते हैं।"}},{"title":{"en":"4. Metacognition & Witnessing (Sākṣī-Bhāva)","hi":"४. मेटा-संज्ञान व साक्षी भाव"},"body":{"en":"Rostrolateral prefrontal cortex enables metacognition—observing your own thought as an object rather than being fused with it. In contemplative training, this shift weakens reactive coupling between craving/aversion circuits and executive behavior.","hi":"रोस्ट्रोलैटरल प्रीफ्रंटल कॉर्टेक्स स्वयं के विचार को बाहर से देखने (मेटा-संज्ञान) की क्षमता देता है, जिससे राग-द्वेष के आवेग और निर्णय के बीच की स्वचालित जकड़ ढीली पड़ती है।"}}]},"phd":{"monograph":{"en":"At the PhD and Tattva-śodha frontier, consciousness research confronts two tightly coupled questions: how does an organism maintain its identity against the second law of thermodynamics, and why does that maintenance feel like anything from the inside? Karl Friston's Free Energy Principle formalizes living minds as self-evidencing systems that enclose internal neural states within a Markov blanket (sensory + active boundary states). By continuously minimizing variational free energy F—an upper bound on sensory surprise—the mind either updates its internal generative model (perception/learning) or acts on the world to sample expected observations (active inference).\n\nYet a purely mathematical minimization of surprise still leaves the philosophical abyss wide open. Integrated Information Theory (IIT 4.0) argues consciousness IS identical to a system's maximal irreducible cause-effect structure (Φ^Max), implying certain high-feedback cortico-thalamic lattices naturally possess intrinsic experience. Contrast this with Gauḍapāda and Advaita Vedānta's non-dual analysis of the Māṇḍūkya Upaniṣad: waking, dreaming, and dreamless sleep are transient, mutually exclusive phenomenal modifications, whereas Turīya is the non-objectifiable invariant ground witnessing both presence and absence of content. Modern neurophenomenology (Varela, Thompson, Lutz) seeks a rigorous bridge by pairing high-density MEG/EEG microstate geometry with first-person observational precision cultivated in deep contemplative traditions.","hi":"पीएचडी एवं तत्व-शोध सीमा पर चेतना विज्ञान दो गहरे प्रश्नों से टकराता है: कोई जीव ऊष्मागतिकी के द्वितीय नियम (बढ़ती एन्ट्रॉपी) के विरुद्ध अपनी पहचान कैसे बनाए रखता है, और उस प्रक्रिया में भीतर से 'अनुभूति' (Qualia) क्यों होती है? कार्ल फ्रिस्टन का फ्री एनर्जी सिद्धांत जीवित मन को 'मार्कोव ब्लैंकेट' से घिरे स्व-प्रमाणिक तंत्र के रूप में मॉडल करता है, जो वेरिएशनल फ्री एनर्जी F (संवेदी आश्चर्य की ऊपरी सीमा) को घटाकर या तो अपना आंतरिक मॉडल बदलता है (सीखना) या जगत पर क्रिया करता है (सक्रिय अनुमान)।\n\nकिंतु केवल गणितीय त्रुटि-न्यूनकरण फिर भी अनुभूति के रहस्य को अधूरा छोड़ देता है। समेकित सूचना सिद्धांत (IIT 4.0) मानता है कि चेतना स्वयं तंत्र की अधिकतम अपरिवर्तनीय कारण-प्रभाव संरचना (Φ^Max) है। इसके विपरीत, माण्डूक्य उपनिषद और गौड़पाद कारिका का अद्वैत विश्लेषण स्पष्ट करता है कि जाग्रत, स्वप्न और सुषुप्ति क्षणभंगुर रूप से आने-जाने वाली अवस्थाएँ हैं, जबकि 'तुरीय' वह अविभाज्य साक्षी अधिष्ठान है जो विषय की उपस्थिति और अनुपस्थिति दोनों का प्रकाशक है।"},"extraPillars":[{"title":{"en":"3. Temporal Thickness & Counterfactual Selfhood","hi":"३. कालिक गहराई एवं प्रति-तथ्यात्मक आत्म-भाव"},"body":{"en":"Minimal biological agents minimize immediate homeostatic error; human minds exhibit extraordinary 'temporal depth'—simulating nested counterfactual futures decades ahead. This deep generative horizon creates both scientific foresight and existential dread.","hi":"सूक्ष्म जीव केवल तात्कालिक संतुलन साधते हैं, जबकि मानव मन दशकों आगे की वैकल्पिक संभावनाओं (Counterfactuals) का अनुकरण करता है—यही क्षमता वैज्ञानिक दूरदर्शिता और अस्तित्वगत चिंता दोनों को जन्म देती है।"}},{"title":{"en":"4. Neurophenomenology & Cessation Microstates","hi":"४. न्यूरो-फेनोमेनोलॉजी व निरोध अवस्थाएँ"},"body":{"en":"Recent ultra-high-density EEG case studies of advanced Nirodha/cessation practitioners report dramatic collapses in alpha-power and predictive hierarchy during zero-content awareness—offering rare empirical constraints on both GNWT and IIT.","hi":"उन्नत ध्यान साधकों में 'निरोध' अवस्था के उच्च-घनत्व EEG अध्ययन दर्शाते हैं कि विषय-रहित निस्तब्धता के दौरान अल्फा शक्ति और पूर्वानुमान पदानुक्रम में तीव्र परिवर्तन आते हैं—जो आधुनिक चेतना सिद्धांतों की प्रत्यक्ष परीक्षा करते हैं।"}}]}}},"psychology":{"lexicon":[{"term":"Individuation (व्यक्तित्व-एकीकरण)","def":{"en":"Carl Jung's lifelong psychological process of integrating conscious persona with repressed shadow and archetypal unconscious contents into an authentic whole.","hi":"कार्ल युंग द्वारा वर्णित वह जीवनपर्यंत प्रक्रिया जिसमें व्यक्ति अपने मुखौटे (Persona), दमित छाया (Shadow) और अचेतन तत्वों को सचेत रूप से एकीकृत करता है।"}},{"term":"Prediction Error (पूर्वानुमान त्रुटि)","def":{"en":"The quantitative mismatch between the brain's top-down generative expectation and incoming bottom-up sensory or interoceptive data.","hi":"मस्तिष्क के पूर्वानुमान और आने वाले वास्तविक संवेदी संकेत के बीच का अंतर जो सीखने व भावना को संचालित करता है।"}},{"term":"Allostatic Load (एलोस्टैटिक भार)","def":{"en":"Cumulative physiological wear on neural, endocrine, and immune systems produced by chronic activation of stress-response loops.","hi":"दीर्घकालिक तनाव प्रतिक्रिया के कारण तंत्रिका, अंतःस्रावी और प्रतिरक्षा तंत्र पर पड़ने वाला संचयी क्षय।"}},{"term":"Reconsolidation (स्मृति पुनर्समेकन)","def":{"en":"The neurobiological window (~6 hours) after a memory is reactivated with a surprise mismatch during which its emotional synaptic trace becomes temporarily editable.","hi":"स्मृति के पुनः स्मरण के बाद का लगभग ६ घंटे का लचीला अंतराल, जिसमें पूर्वानुमान-अंतर होने पर उसकी भावनात्मक तीव्रता को पुनः लिखा जा सकता है।"}}],"sources":["Daniel Kahneman & Amos Tversky — Prospect Theory (1979)","Carl G. Jung — Archetypes and the Collective Unconscious","Karim Nader et al. — Fear Memory Reconsolidation (Nature, 2000)","Karl Friston, Rick Adams & Harriet Feldman — Computational Psychiatry"],"frontier":{"en":"The Replication & Reduction Gap: Why do complex psychological phenomena resist simple single-biomarker mapping, and how can computational phenotypes capture context-dependent human trauma, meaning, and resilience without reducing psyche to mere neurochemistry?","hi":"मनोवैज्ञानिक पुनरावृत्ति एवं अपचयन की सीमा: जटिल मानसिक स्थितियाँ किसी एकल जैविक संकेतक में क्यों नहीं बंध पातीं? क्या कम्प्यूटेशनल मॉडल मानव आघात, अर्थ-बोध और मानसिक लचीलेपन को केवल रसायन-शास्त्र में घटाए बिना माप सकते हैं?"},"levels":{"student":{"monograph":{"en":"Human judgment did not evolve to behave like a cold statistical calculator; it evolved to keep fragile bodies alive in fast, uncertain environments where missing a predator cost infinitely more than fleeing a rustling bush. That asymmetry explains why cognitive biases feel so effortless and invisible from the inside. Confirmation bias protects energy by favoring familiar models; availability bias overweights vivid emotional stories over dry base rates; and social conformity shields belonging inside groups where exile once meant peril.\n\nTrue psychological maturity begins the moment you stop viewing emotion as the enemy of reason and instead understand both as coupled adaptive systems. Attachment research shows infants internalize 'working models' of whether the world is responsive, chaotic, or cold—patterns that quietly replay in adult intimacy, leadership, and trust. Recognizing a bias or attachment trigger does not erase it overnight, yet naming the loop introduces a crucial pause between stimulus and reaction where deliberate growth takes root.","hi":"मानव बुद्धि किसी शांत सांख्यिकीय कैलकुलेटर की तरह विकसित नहीं हुई थी; यह अनिश्चित व तीव्र वातावरण में जीवित रहने के लिए बनी थी जहाँ एक वास्तविक खतरा चूक जाने की कीमत झूठे डर से कहीं अधिक थी। यही विकासवादी विषमता बताती है कि संज्ञानात्मक पूर्वाग्रह भीतर से इतने स्वाभाविक और अदृश्य क्यों लगते हैं। पुष्टि पूर्वाग्रह ऊर्जा बचाता है, उपलब्धता पूर्वाग्रह चमकीली कहानियों को आंकड़ों से अधिक भार देता है, और समूह-अनुरूपता सुरक्षा की भावना देती है।\n\nपरिपक्व मनोविज्ञान की शुरुआत तब होती है जब व्यक्ति भावना को तर्क का शत्रु न मानकर दोनों को परस्पर जुड़े अनुकूली तंत्र के रूप में देखता है। लगाव सिद्धांत (Attachment Theory) दर्शाता है कि बचपन में बने सुरक्षित या असुरक्षित आंतरिक मॉडल वयस्क संबंधों, विश्वास और नेतृत्व में चुपचाप दोहराए जाते हैं। पैटर्न को पहचान लेना तुरंत उसे मिटाता नहीं, किंतु उत्तेजना और प्रतिक्रिया के बीच वह अमूल्य विराम उत्पन्न कर देता है जहाँ सचेत परिवर्तन संभव होता है।"},"extraPillars":[{"title":{"en":"3. Attachment Blueprints Across Adulthood","hi":"३. वयस्क जीवन में लगाव प्रारूप"},"body":{"en":"Secure, anxious, avoidant, and disorganized attachment strategies represent calibrated predictions about caregiver availability that shape conflict repair, autonomy, and emotional co-regulation decades later.","hi":"सुरक्षित, चिंतित, विमुख और अव्यवस्थित लगाव शैलियाँ वास्तव में प्रारंभिक देखभाल के आधार पर बनी दीर्घकालिक सुरक्षा रणनीतियाँ हैं जो वयस्क संबंधों की गुणवत्ता तय करती हैं।"}},{"title":{"en":"4. Dopamine: Anticipation Over Pleasure","hi":"४. डोपामीन: आनंद नहीं, प्रत्याशा का संकेत"},"body":{"en":"Mesolimbic dopamine encodes reward prediction error ('better or worse than expected'), driving curiosity, craving, and habit loops rather than simple passive satisfaction.","hi":"मस्तिष्क का डोपामीन तंत्र केवल सुख नहीं, बल्कि 'उम्मीद से बेहतर परिणाम' के संकेत (Reward Prediction Error) को दर्शाता है, जो खोज, लालसा और आदत का ईंधन है।"}}]},"master":{"monograph":{"en":"Classical psychoanalysis spoke in poetic metaphors of Ego, Id, and Shadow; modern cognitive neuroscience translates those same dynamics into precision-weighted hierarchical Bayesian inference. Your visual, emotional, and social worlds are not passively downloaded like a camera film. Instead, deeper cortical layers continuously generate predictions about what is likely happening ('top-down priors'), while sensory organs mostly transmit the surprises ('prediction errors') that violate expectation.\n\nThis framework explains Jungian projection with astonishing clarity. When an unexamined fear or disowned impulse becomes a rigid high-precision prior, ambiguous cues from other people are easily interpreted through that hidden template. Meanwhile, somatic and polyvagal perspectives reveal why purely verbal insight often fails to heal deep trauma: when threat imprints live inside brainstem-limbic autonomic maps (freeze, fawn, hypervigilance), safety must be re-learned bottom-up through breath, interoception, and titrated exposure—not argument alone.","hi":"शास्त्रीय मनोविश्लेषण ने अहं, इद और छाया की भाषा में मन की व्याख्या की; आधुनिक संज्ञानात्मक विज्ञान उसी गतिकी को 'प्रिसिजन-भारित बेजियन अनुमान' की सटीक भाषा देता है। आपका दृश्य और सामाजिक अनुभव किसी कैमरे की रिकॉर्डिंग नहीं है, बल्कि प्रांतस्था निरंतर पूर्वानुमान रचती है और इंद्रियाँ मुख्यतः उन विसंगतियों (Prediction Errors) को ऊपर भेजती हैं जो अपेक्षा से भिन्न होती हैं।\n\nयह ढाँचा युंग के प्रक्षेपण (Projection) को अद्भुत स्पष्टता से समझाता है: जब कोई अनदेखा भय अत्यंत कठोर पूर्व-धारणा बन जाता है, तो दूसरों के साधारण व्यवहार भी उसी छिपे सांचे में दिखने लगते हैं। दैहिक व पॉलीवेगल दृष्टिकोण दर्शाते हैं कि गहन आघात केवल बातों या तर्क से क्यों नहीं मिटता—क्योंकि वह स्वायत्त तंत्रिका तंत्र में शारीरिक सुरक्षा-प्रतिक्रिया के रूप में अंकित होता है और श्वास व संवेदी संतुलन से ही सुलझता है।"},"extraPillars":[{"title":{"en":"3. Cognitive Dissonance & Identity Defense","hi":"३. संज्ञानात्मक असंगति व अहं-रक्षा"},"body":{"en":"When new evidence contradicts a core identity narrative, the brain often experiences visceral threat and rationalizes away facts to preserve narrative coherence—unless psychological safety lowers defensive precision.","hi":"जब नया प्रमाण हमारी मूल पहचान से टकराता है, तो मस्तिष्क उसे मानसिक खतरे जैसा मानता है और तथ्यों को मोड़कर अपनी कथा बचाने का प्रयास करता है।"}},{"title":{"en":"4. Intrinsic Motivation & Self-Determination","hi":"४. आंतरिक प्रेरणा व आत्म-निर्धारण"},"body":{"en":"Across cultures, durable human flourishing rests on three psychological nutrients: autonomy (authorship), competence (calibrated mastery), and relatedness (authentic mutual belonging).","hi":"सभी संस्कृतियों में दीर्घकालिक मानसिक विकास तीन मूल स्तंभों पर टिकता है: स्वायत्तता (स्व-निर्णय), दक्षता (सीखने का संतोष) और सार्थक संबंध।"}}]},"phd":{"monograph":{"en":"At the PhD research frontier, computational psychiatry models psychopathology as systematic aberrations in hierarchical precision control rather than static chemical shortages. In chronic schizophrenia or paranoid ideation, abnormally attenuated low-level sensory precision or hyper-precise high-level priors can render internally generated hypotheses indistinguishable from perceptual fact. In severe depression, persistent negative expected-utility priors dampen dopaminergic learning rates from positive evidence, locking phase-space behavior inside a deep low-energy attractor basin.\n\nParallel advances in epigenetics and memory reconsolidation shatter the old dogma that adult emotional circuits are permanently fixed. Reactivating a conditioned fear engram while simultaneously presenting a clear prediction-error mismatch triggers synaptic destabilization (via ubiquitin-proteasome protein degradation) followed by a 4–6 hour protein-synthesis-dependent window in which new non-threatening learning can physically overwrite the original emotional association. Simultaneously, glucocorticoid-axis methylation studies (NR3C1, FKBP5) demonstrate how chronic environmental stress writes reversible biochemical annotations onto stress-regulation genes—bridging culture, biography, and molecular biology.","hi":"पीएचडी स्तर पर कम्प्यूटेशनल साइकियाट्री मानसिक विकारों को किसी एक रसायन की कमी के बजाय पदानुक्रमित प्रिसिजन-नियंत्रण की गतिक विसंगति मानती है। सिज़ोफ्रेनिया या भ्रम की स्थिति में दोषपूर्ण संवेदी प्रिसिजन आंतरिक विचारों को बाह्य सत्य जैसा प्रतीत करा सकता है, जबकि गंभीर अवसाद में कठोर नकारात्मक पूर्व-धारणाएँ सकारात्मक अनुभवों से सीखने की दर को अत्यंत कम कर देती हैं।\n\nएपिजेनेटिक्स और स्मृति पुनर्समेकन के शोध ने इस पुरानी मान्यता को तोड़ दिया कि वयस्क भावनात्मक सर्किट स्थायी हैं। किसी भय-स्मृति को जाग्रत कर उसी समय स्पष्ट असमानता (Prediction Error) प्रस्तुत करने पर सिनैप्टिक एन्ग्राम अस्थायी रूप से अस्थिर होकर नए संशोधन के लिए खुल जाता है। वहीं NR3C1 और FKBP5 जैसे जीनों के मिथाइलेशन अध्ययन दर्शाते हैं कि दीर्घकालिक तनाव जीवन-कथा को आणविक स्तर पर कैसे अंकित करता है।"},"extraPillars":[{"title":{"en":"3. Network Theory of Mental Disorders","hi":"३. मानसिक विकारों का नेटवर्क सिद्धांत"},"body":{"en":"Instead of assuming one hidden latent disease causes all symptoms, dynamic network models show symptoms mutually reinforce one another (insomnia → fatigue → rumination → isolation) until crossing a critical tipping point.","hi":"किसी एकल छिपे कारण के बजाय नेटवर्क मॉडल दिखाता है कि अनिद्रा, थकान और एकांत जैसे लक्षण एक-दूसरे को परस्पर बढ़ाते हुए गंभीर अवस्था (Tipping Point) पैदा करते हैं।"}},{"title":{"en":"4. Bayesian Brain & Psychedelic Entropy","hi":"४. एन्ट्रॉपिक मस्तिष्क व कठोर धारणा-विघटन"},"body":{"en":"The REBUS model proposes that classic serotonergic compounds transiently relax high-level predictive priors (lowering DMN precision), dramatically increasing cortical entropy and opening windows for deep belief revision when supported safely.","hi":"REBUS मॉडल दर्शाता है कि उच्च-स्तरीय पूर्व-धारणाओं की कठोरता को अस्थायी रूप से ढीला करने पर मस्तिष्क की सूचनात्मक एन्ट्रॉपी बढ़ती है, जिससे गहरी मान्यताओं का पुनर्गठन संभव होता है।"}}]}}},"philosophy":{"lexicon":[{"term":"Pramāṇa (प्रमाण)","def":{"en":"A valid, reliable epistemic means of acquiring non-erroneous knowledge (e.g., perception, inference, testimony, postulation).","hi":"त्रुटिरहित यथार्थ ज्ञान प्राप्त करने का प्रमाणिक व विश्वसनीय साधन (जैसे प्रत्यक्ष, अनुमान, शब्द, अर्थापत्ति)।"}},{"term":"Pratītyasamutpāda (प्रतीत्यसमुत्पाद)","def":{"en":"Dependent co-arising: no entity exists in isolation with independent essence; everything arises conditioned upon a web of causes and relations.","hi":"कोई भी वस्तु स्वतंत्र रूप से अपने बल पर स्थित नहीं; प्रत्येक घटना कारणों और संबंधों के जाल पर आश्रित होकर उदित होती है।"}},{"term":"Qualia (क्वालिया)","def":{"en":"The raw, subjective, first-person felt character of experience—such as the redness of red or the ache of grief—irreducible to third-person physics equations.","hi":"अनुभव का शुद्ध व्यक्तिगत व आंतरिक गुण—जैसे लाल रंग की लाली या शोक की पीड़ा—जिसे केवल बाह्य भौतिक समीकरणों से नहीं मापा जा सकता।"}},{"term":"Pratyabhijñā (प्रत्यभिज्ञा)","def":{"en":"Kashmir Shaivism's philosophy of 'Recognition'—realizing that finite individual awareness and universal luminous consciousness (Śiva) are non-different.","hi":"कश्मीर शैव दर्शन की 'पहिचान' प्रक्रिया—यह प्रत्यक्ष बोध कि सीमित व्यक्तिगत चेतना और सार्वभौमिक प्रकाशमय चेतना (शिव) अभिन्न हैं।"}}],"sources":["Nāgārjuna — Mūlamadhyamakakārikā (c. 2nd c. CE)","Ādi Śaṅkara — Vivekacūḍāmaṇi & Brahma Sūtra Bhāṣya","Immanuel Kant — Critique of Pure Reason (1781)","Abhinavagupta — Tantrāloka & Īśvarapratyabhijñāvimarśinī","David Chalmers — The Conscious Mind (1996)"],"frontier":{"en":"The Realism vs. Structuralism Divide: If modern physics reveals only relational symmetries, quantum operators, and mathematical structures—never isolated billiard-ball substances—should philosophers embrace Ontic Structural Realism, Cosmopsychism, or Madhyamaka non-foundationalism?","hi":"यथार्थवाद बनाम संरचनावाद का विवाद: यदि आधुनिक भौतिकी केवल संबंधात्मक सममिति, क्वांटम ऑपरेटर और गणितीय संरचनाएँ दिखाती है—कोई स्वतंत्र ठोस कण नहीं—तो क्या दर्शन को ऑन्टिक स्ट्रक्चरल रियलिज्म, सर्वचेतनवाद या माध्यमक निःस्वभावता स्वीकारनी चाहिए?"},"levels":{"student":{"monograph":{"en":"Every discipline—physics, law, medicine, or psychology—stands on philosophical choices that its own laboratory instruments cannot measure. What counts as reliable proof? What separates truth from mere popular consensus? Why should an intelligent agent act justly when injustice seems profitable? Philosophy trains the intellectual immune system by turning hidden assumptions into explicit claims that can be scrutinized, refined, or dismantled.\n\nIndian and Western traditions pursued these questions with extraordinary precision. While Plato explored ideal mathematical Forms and Aristotle built categorical syllogisms, the Indian Nyāya school crafted a disciplined five-step logic (Pañcāvayava) demanding both logical coherence and real-world corroborating examples (Dṛṣṭānta). Notice how mature inquiry holds two rare virtues simultaneously: ruthless clarity when testing an argument, and deep humility recognizing that our current concepts remain provisional maps of reality.","hi":"भौतिकी, कानून, चिकित्सा या मनोविज्ञान—प्रत्येक विषय ऐसी दार्शनिक मान्यताओं पर टिका होता है जिन्हें उसके अपने उपकरण माप नहीं सकते। विश्वसनीय प्रमाण क्या है? सत्य और लोकप्रिय सहमति में क्या अंतर है? जब अन्याय लाभदायक दिखे, तब न्याय क्यों चुना जाए? दर्शन छिपी हुई धारणाओं को स्पष्ट दावों में बदलकर हमारी बौद्धिक प्रतिरक्षा प्रणाली को प्रशिक्षित करता है।\n\nभारतीय और पाश्चात्य परंपराओं ने अत्यंत सटीकता से ये प्रश्न पूछे। जहाँ प्लेटो ने आदर्श गणितीय रूपों और अरस्तू ने तर्कवाक्यों का अध्ययन किया, वहीं भारतीय न्याय दर्शन ने पाँच-चरणों वाली तर्क प्रणाली (पंचावयव न्याय) बनाई जो तार्किक संगति के साथ प्रत्यक्ष उदाहरण (दृष्टान्त) भी अनिवार्य करती थी।"},"extraPillars":[{"title":{"en":"3. Epistemic Humility & Socratic Elenchus","hi":"३. बौद्धिक विनम्रता व सुकराती संवाद"},"body":{"en":"Socrates showed that real wisdom starts by exposing confident ignorance through disciplined questioning; Indian Upanishadic dialogues similarly test every preliminary definition ('Neti, Neti') until only bedrock truth endures.","hi":"सुकरात ने प्रश्नों से आत्मविश्वास भरे अज्ञान को उजागर किया; इसी प्रकार उपनिषद संवाद हर अपूर्ण परिभाषा को 'नेति-नेति' से परखते हैं।"}},{"title":{"en":"4. Ethics Beyond Social Convention","hi":"४. परंपरा से परे नीतिशास्त्र की कसौटी"},"body":{"en":"Mature ethics contrasts Deontology (universal duty, Nishkama Karma), Consequentialism (net welfare outcomes), and Virtue Ethics (Dharma & flourishing character)—forcing clear judgment in moral dilemmas.","hi":"नीतिशास्त्र कर्तव्यवाद (निष्काम कर्म), परिणामवाद (सामूहिक कल्याण) और सद्गुण नीतिशास्त्र (धर्म व चरित्र) के बीच गहरा संतुलन सिखाता है।"}}]},"master":{"monograph":{"en":"A decisive turning point in both Eastern and Western philosophy occurred when thinkers realized the observer is never a transparent window onto an untouched external archive. Immanuel Kant argued that space, time, and causality are not raw furniture found outside the mind, but the very formatting lenses through which finite minds synthesize experience. Centuries earlier, Yogācāra and Advaita Vedānta investigated the same asymmetry from the inside: every perception arrives already colored by conceptual superimposition (Adhyāsa / Vikalpa).\n\nNāgārjuna's Madhyamaka carries this deconstruction to breathtaking rigor. Applying the four-cornered negation (Catuṣkoṭi), he dismantles every claim that objects, causes, motion, or the self possess independent, self-sufficient essence (Svabhāva). Rather than collapsing into cynical nihilism, emptiness (Śūnyatā) liberates reality into dynamic relationality: it is precisely because things lack rigid frozen essence that growth, causality, compassion, and scientific transformation remain possible.","hi":"पूर्व और पश्चिम दोनों के दर्शन में निर्णायक मोड़ तब आया जब विचारकों ने जाना कि प्रेक्षक बाह्य जगत का निष्क्रिय शीशा नहीं है। इमैनुअल कांट ने तर्क दिया कि देश, काल और कारणता बाहर पड़ी वस्तुएँ नहीं, बल्कि वे संज्ञानात्मक सांचे हैं जिनमें हमारी बुद्धि अनुभव को ढालती है। सदियों पहले योगाचार और अद्वैत वेदांत ने भीतर से इसी विषय को परखा कि प्रत्येक प्रत्यक्ष अनुभव अध्यास और विकल्पों से रंगा होता है।\n\nनागार्जुन का माध्यमक दर्शन इस विश्लेषण को अद्भुत ऊँचाई तक ले जाता है। चतुष्कोटि तर्क से वे हर उस दावे का खंडन करते हैं जो वस्तु, कारण या आत्मा में स्वतंत्र स्थिर स्वभाव (Svabhāva) मानता हो। शून्यता का अर्थ अभाव नहीं, बल्कि गतिशील पारस्परिक निर्भरता है—जिसके कारण परिवर्तन, कारण-कार्य और करुणा संभव होते हैं।"},"extraPillars":[{"title":{"en":"3. Phenomenology (Husserl & Epoché)","hi":"३. फेनोमेनोलॉजी व एपोखे विधि"},"body":{"en":"Husserl's Epoché brackets assumptions about the external world to study pure intentional structures of lived experience directly—echoing contemplative Vipassana and Vedantic Sakshi inquiry.","hi":"हुसर्ल की 'एपोखे' विधि बाह्य मान्यताओं को रोककर प्रत्यक्ष अनुभव की शुद्ध संरचना का निरीक्षण करती है, जो विपश्यना और साक्षी साधना से मिलती है।"}},{"title":{"en":"4. Language Games & Meaning (Bhartṛhari vs Wittgenstein)","hi":"४. शब्द-तत्व व भाषा दर्शन"},"body":{"en":"Bhartṛhari's Vākyapadīya proposed Sphoṭa—meaning flashes as a holistic indivisible gesture rather than piece-by-piece syllables—anticipating holistic semantics and Wittgenstein's focus on lived linguistic use.","hi":"भर्तृहरि के वाक्यपदीय ने 'स्फोट' सिद्धांत से बताया कि वाक्य का अर्थ अक्षरों को जोड़कर नहीं, बल्कि एक अखंड अंतर्बोध के रूप में उदित होता है।"}}]},"phd":{"monograph":{"en":"Modern analytic metaphysics faces its most unsettling impasse around consciousness and physical law. On one hand, causal closure of physics insists every physical event has a sufficient physical cause; on the other, the Hard Problem demonstrates that structural/dynamical facts (mass, charge, neuronal firing) never logically entail subjective interiority (qualia). Dualism fractures causality; reductive illusionism asks us to deny the single most indisputable datum of existence—experience itself.\n\nTwo deeply coherent non-reductive resolutions dominate frontier scholarship. Russellian Monism observes that physics describes matter purely extrinsically and dispositionally (how mass curves geometry, how charge attracts charge), leaving matter's intrinsic categorical nature open to be proto-phenomenal or experiential. In parallel, Abhinavagupta's Trika / Pratyabhijñā metaphysics in Kashmir Shaivism refuses to treat consciousness as passive: Prakāśa (luminosity) and Vimarśa (creative self-reflexivity) dynamically contract themselves via Svātantrya into the nested laws, energies, and observer-observed polarities of physical reality—reconciling real cosmic order with non-dual interiority.","hi":"आधुनिक विश्लेषणात्मक तत्वमीमांसा चेतना और भौतिक नियमों के सबसे जटिल चौराहे पर खड़ी है। एक ओर भौतिकी का कारण-नियम हर भौतिक घटना का भौतिक कारण मांगता है; दूसरी ओर 'कठिन समस्या' दिखाती है कि द्रव्यमान, आवेश या न्यूरॉन गतिविधि से आंतरिक अनुभूति (Qualia) का तार्किक जन्म सिद्ध नहीं होता।\n\nदो गंभीर गैर-अपचयनवादी समाधान उभरते हैं: रसेलियन अद्वैतवाद कहता है कि भौतिकी केवल बाह्य संबंधों का वर्णन करती है, जबकि पदार्थ का आंतरिक तात्विक आधार अनुभूतिमय हो सकता है। वहीं कश्मीर शैव दर्शन में अभिनवगुप्त का प्रत्यभिज्ञा दर्शन मानता है कि 'प्रकाश' (बोध) और 'विमर्श' (आत्म-चिंतन) अपने 'स्वातंत्र्य' बल से संकुचित होकर भौतिक जगत के नियमों, ऊर्जा और प्रेक्षक-दृश्य द्वैत का रूप धारण करते हैं।"},"extraPillars":[{"title":{"en":"3. Metaphysical Grounding & Fundamentality","hi":"३. तात्विक आधार (Grounding) सिद्धांत"},"body":{"en":"Contemporary metaphysics replaces crude reduction with layered grounding relations: just as tables are grounded in atoms without losing functional reality, higher mental or mathematical truths may stand in asymmetric ontological dependence.","hi":"समकालीन दर्शन सरल अपचयन के स्थान पर 'ग्राउंडिंग' संबंधों का अध्ययन करता है—जहाँ उच्च-स्तरीय संरचनाएँ सूक्ष्म आधार पर टिककर भी अपना स्वतंत्र यथार्थ रखती हैं।"}},{"title":{"en":"4. Non-Foundationalism & Coherence Truth","hi":"४. निराधारवाद व समेकित सत्य-संरचना"},"body":{"en":"Both Madhyamaka Buddhism and Quine's web-of-belief reject immutable atomic axioms inside conceptual systems; justification emerges globally from mutual structural coherence and pragmatic resilience under inquiry.","hi":"माध्यमक दर्शन और क्वाइन का 'विश्वास-जाल' सिद्धांत किसी एक अटल आधार वाक्य के बजाय समग्र संरचनात्मक सुसंगति और परीक्षण में टिकाऊपन को सत्य की कसौटी मानते हैं।"}}]}}},"ancient":{"lexicon":[{"term":"Paramāṇu (परमाणु)","def":{"en":"In Kaṇāda's Vaiśeṣika natural philosophy, the smallest indivisible, eternal unit of material substance that aggregates into diatomic and triatomic bodies.","hi":"कणाद के वैशेषिक दर्शन में द्रव्य की सबसे छोटी अविभाज्य, नित्य इकाई जो संयोग कर स्थूल अणु और पदार्थ बनाती है।"}},{"term":"Pratyāhāra (प्रत्याहार)","def":{"en":"Pāṇini's optimal two-character phonetic subset code derived from the 14 Māheśvara Sūtras—the earliest formal data-compression device in grammar.","hi":"पाणिनि के १४ माहेश्वर सूत्रों से निर्मित दो-अक्षरों का ध्वनि-वर्ग संकेतक, जो विश्व की प्राचीनतम औपचारिक संपीड़न विधि है।"}},{"term":"Vega (वेग)","def":{"en":"Momentum or impetus in Nyāya-Vaiśeṣika mechanics, described by Praśastapāda as a latent quality sustaining motion until counteracted by obstacle or gravity.","hi":"न्याय-वैशेषिक में संवेग/इम्पेटस का सिद्धांत जो किसी गतिशील वस्तु को अवरोध या गुरुत्व के बिना निरंतर चलायमान रखता है।"}},{"term":"Pīlupāka (पीलुपाक)","def":{"en":"Vaiśeṣika atomic theory of chemical transformation proposing heat breaks atomic bonds and reassembles new compounds inside fired clay or metals.","hi":"वैशेषिक का रासायनिक परिवर्तन सिद्धांत जिसमें ऊष्मा परमाणुओं के स्तर पर बंध तोड़कर नए गुणयुक्त पदार्थ बनाती है।"}}],"sources":["Baudhāyana & Āpastamba Śulbasūtras (c. 800–600 BCE)","Pāṇini — Aṣṭādhyāyī (c. 5th c. BCE)","Kaṇāda — Vaiśeṣika Sūtra & Praśastapāda Bhāṣya","Śatapatha Brāhmaṇa & Vedāṅga Jyotiṣa (Lagadha)","Nāgārjuna — Rasaratnākara & Zawar Zinc Metallurgy Evidence"],"frontier":{"en":"The Precessional Chronology & Lost Text Horizon: Cross-referencing textual solstice statements (e.g., Kṛttikā rising due east, Dhaniṣṭhā winter solstice) against modern JPL orbital ephemerides raises deep historiographical debates about oral transmission longevity, symbolic versus observational sky readings, and the immense fraction of ancient palm-leaf manuscripts lost to climate and upheaval.","hi":"अयन-कालानुक्रम और लुप्त ग्रंथों का क्षितिज: प्राचीन ग्रंथों के खगोलीय वर्णनों (जैसे कृत्तिका का पूर्वोदय, धनिष्ठा में उत्तरायण) को आधुनिक JPL कक्षीय गणनाओं से मिलाने पर मौखिक परंपरा की शुद्धता, प्रतीकात्मक बनाम प्रत्यक्ष प्रेक्षण और जलवायु/इतिहास में लुप्त हुए लाखों ताड़पत्र ग्रंथों को लेकर गहन शोध विवाद जारी हैं।"},"levels":{"student":{"monograph":{"en":"Ancient civilizations are often portrayed falsely as either mystical perfection or blind superstition. The true historical record is far more impressive: ancient scholars worked intensely with geometry, metallurgy, acoustics, medicine, linguistics, and naked-eye sky astronomy—achieving extraordinary precision through patience, oral memory, and institutional debate.\n\nConsider three concrete achievements. First, India's Śulbasūtras (~800 BCE) laid out geometric rope-and-stake algorithms for transforming squares into equal-area circles and rectangles, stating the diagonal theorem centuries before Pythagoras. Second, ancient Rajasthan's Zawar mines operated downward-distillation furnaces producing pure metallic zinc centuries before Europe isolated it. Third, classical universities like Takṣaśilā and Nālandā sustained residential libraries and fierce open scholarly debates where ideas survived only if they withstood cross-examination.","hi":"प्राचीन सभ्यताओं को अक्सर या तो नितांत अंधविश्वास कहा जाता है या फिर चमत्कारी मिथक। वास्तविक ऐतिहासिक प्रमाण कहीं अधिक प्रेरणादायक हैं: प्राचीन आचार्यों ने ज्यामिति, धातुकर्म, ध्वनि-विज्ञान, आयुर्वेद, भाषा-विज्ञान और नग्न-नेत्र खगोलशास्त्र में धैर्य, स्मृति और शास्त्रार्थ के बल पर अद्भुत सटीकता प्राप्त की।\n\nतीन ठोस उदाहरण देखें। पहला, शुल्ब सूत्रों (~८०० ईसा पूर्व) ने वेदियों के क्षेत्रफल रूपांतरण हेतु रस्सी-खूँटे से ज्यामितीय प्रमेय दिए और पाइथागोरस से सदियों पहले विकर्ण नियम लिखा। दूसरा, राजस्थान की जावर खदानों में यूरोप से सदियों पहले जस्ता (Zinc) आसवन की औद्योगिक भट्ठियाँ चलती थीं। तीसरा, तक्षशिला और नालंदा जैसे महाविहारों में खुली वाद-विवाद परंपरा थी जहाँ केवल वही सिद्धांत टिकता था जो कठोर परीक्षण पार करे।"},"extraPillars":[{"title":{"en":"3. Wootz Crucible Steel Metallurgy","hi":"३. वूट्ज़ क्रूसिबल इस्पात धातुकर्म"},"body":{"en":"Southern India perfected high-carbon Wootz steel traded globally as 'Damascus blades.' Electron microscopy of surviving blades revealed extraordinary strength linked to cementite nanowires and trace carbon nanotubes formed by slow crucible cooling.","hi":"दक्षिण भारत का उच्च-कार्बन वूट्ज़ इस्पात विश्व में 'दमिश्क तलवार' के नाम से प्रसिद्ध था; आधुनिक सूक्ष्मदर्शी जांच में इसमें कार्बन नैनोट्यूब जैसी सूक्ष्म संरचनाएँ मिलीं।"}},{"title":{"en":"4. Prosody & Pingala's Binary Combinatorics","hi":"४. पिंगल छंदशास्त्र व द्विआधारी गणित"},"body":{"en":"In Chandaḥśāstra (~3rd c. BCE), Piṅgala classified poetic meters using Laghu (short) and Guru (long) syllables—producing exact binary indexing, Pascal's triangle (Meru Prastāra), and Fibonacci sequences (Mātrāmeru).","hi":"पिंगलाचार्य ने लघु-गुरु मात्राओं के संयोजन से द्विआधारी (Binary) गणना, पास्कल त्रिभुज (मेरु प्रस्तार) और फाइबोनैचि अनुक्रम की नींव रखी।"}}]},"master":{"monograph":{"en":"Studying ancient knowledge at a mature graduate level demands separating poetic allegory from verifiable operational science. When ancient natural philosophers described Matter, Heat, Sound, and Motion, they built coherent axial-age conceptual engines. The Sāṃkhya framework modeled cosmic unfolding from subtle potentiality (Prakṛti) through information/discernment (Mahat) down to perceptible elements (Pañcamahābhūta), while Vaiśeṣika constructed a discrete atomism with rigorous categories (Padārthas) predicting chemical bond transformation via thermal action.\n\nGlobally, knowledge moved across dynamic silk-road and maritime networks: Alexandrian Hermeticism blended Egyptian temple craft with Greek geometry; Baghdad's Bayt al-Hikma translated Siddhantic Sanskrit treatises (Sindhind) into Arabic, transmitting positional zero and sine trigonometry across Europe; and medieval India's Kerala and Ujjain lineages continuously recalibrated astronomical tables against observed eclipses.","hi":"प्राचीन ज्ञान का परिपक्व अध्ययन करने के लिए काव्यात्मक प्रतीकवाद को सत्यापन योग्य वैज्ञानिक पद्धति से अलग करना आवश्यक है। सांख्य दर्शन ने सूक्ष्म अव्यक्त प्रकृति से बुद्धि, अहंकार और पंचमहाभूतों के क्रमिक विकास का वर्गीकरण बनाया, जबकि वैशेषिक ने छह पदार्थों और परमाणु-वाद द्वारा ऊष्मीय रासायनिक परिवर्तन को समझाया।\n\nयह ज्ञान कभी एकल द्वीप में बंद नहीं रहा: सिकंदरिया की हर्मेटिक परंपरा, बगदाद के 'बैत अल-हिक्मा' (जहाँ भारतीय सिद्धान्त ग्रंथों का अनुवाद होकर शून्य व ज्या त्रिकोणमिति यूरोप पहुँची), और उज्जैन व केरल की निरंतर प्रेक्षण परंपराओं ने विश्व विज्ञान को परस्पर समृद्ध किया।"},"extraPillars":[{"title":{"en":"3. Āyurvedic Systems Physiology (Tridoṣa)","hi":"३. आयुर्वेदिक प्रणाली-शरीरक्रिया (त्रिदोष)"},"body":{"en":"Rather than isolated organ parts, Vāta (movement/neural signaling), Pitta (metabolic transformation), and Kapha (structural cohesion/anabolism) encode a functional homeostatic triad echoed in modern systems biology.","hi":"वात (गति व तंत्रिका संकेत), पित्त (उपापचय व ऊष्मा) और कफ (संरचना व संश्लेषण) शरीर को एक गतिशील संतुलन तंत्र के रूप में देखते हैं।"}},{"title":{"en":"4. Acoustic Sanctums & Cātuḥsaraṇa Acoustics","hi":"४. स्थापत्य ध्वनि-विज्ञान व प्रतिध्वनि"},"body":{"en":"Classical stone temple mandapas, whispering galleries (Gol Gumbaz), and musical pillars in Hampi demonstrate empirical mastery of standing-wave harmonics, lithic resonance, and acoustic reverberation decay.","hi":"हम्पी के संगीतमय स्तंभ और गोल गुम्बज़ जैसी संरचनाएँ अप्रगामी तरंगों (Standing Waves) और ध्वनि-अनुनाद के व्यावहारिक कौशल का प्रमाण हैं।"}}]},"phd":{"monograph":{"en":"Two towering intellectual achievements elevate ancient Indian formal science to direct parity with 20th-century mathematical logic and computer science. First, Pāṇini's Aṣṭādhyāyī (~5th c. BCE) encodes nearly 4,000 generative rewrite rules governing Sanskrit morphology and phonology using context-sensitive environments, rule-ordering conflict resolution (Paribhāṣā), recursion, auxiliary metalinguistic tags (It), and null morphemes (Lopa). Computer scientists recognize it as structurally isomorphic to Backus–Naur Form (BNF) and formal compiler design—compiled entirely for human oral memory.\n\nSecond, Navya-Nyāya ('New Logic'), forged by Gaṅgeśa Upādhyāya (14th c.) and Raghunātha Śiromaṇi, invented a technical symbolic prose using nested 'limitor' operators (Avacchedakatā) to eliminate natural-language ambiguity in epistemic proofs, double-negations, and relational quantification. Studying these texts alongside precessional archaeoastronomy and comparative philology reveals antiquity not as a quaint prelude, but as an extraordinary parallel history of formal human reason.","hi":"दो महान उपलब्धियाँ प्राचीन भारतीय औपचारिक विज्ञान को बीसवीं सदी के गणितीय तर्कशास्त्र और कंप्यूटर विज्ञान के समकक्ष खड़ा करती हैं। प्रथम, पाणिनि की अष्टाध्यायी (~५वीं सदी ईसा पूर्व) लगभग ४००० पुनरावर्ती नियमों (Rewrite Rules), परिभाषा मेटा-नियमों, 'इत्' संकेतों और शून्य-लोप (Lopa) द्वारा संस्कृत व्याकरण रचती है—जो आधुनिक बैकस-नौर रूप (BNF) के समतुल्य है।\n\nद्वितीय, गंगेश उपाध्याय और रघुनाथ शिरोमणि के नव्य-न्याय ने 'अवच्छेदकता' जैसी अत्यंत सटीक तकनीकी शब्दावली गढ़ी ताकि ज्ञान-मीमांसा के प्रमाणों, द्वैत-निषेधों और संबंधात्मक परिमाणकों में भाषा की कोई अस्पष्टता न बचे। यह परंपरा मानव तर्कशास्त्र के इतिहास की अद्वितीय धरोहर है।"},"extraPillars":[{"title":{"en":"3. Oral Fidelity & Vikṛtipāṭha Error-Correction","hi":"३. मौखिक पाठ-संरक्षण व त्रुटि-सुधार कोड"},"body":{"en":"Vedic recitation modes (Jaṭāpāṭha, Ghanapāṭha) permute word pairs forward and backward in overlapping cryptographic weaves—acting as human parity-check / checksum codes preserving exact phonemes across millennia.","hi":"जटापाठ और घनपाठ जैसी वैदिक पाठ-विधियाँ शब्दों को विशेष आगे-पीछे के क्रम में दोहराकर त्रुटि-निवारक (Checksum) कोड की भाँति सहस्राब्दियों तक शुद्ध उच्चारण सुरक्षित रखती हैं।"}},{"title":{"en":"4. Cross-Epoch Precessional Calibration","hi":"४. युग-पार अयन-आधारित खगोल सत्यापन"},"body":{"en":"Serious scholarly dating combines textual astronomy, radiocarbon/archaeological stratigraphy, linguistic evolution, and paleoclimate proxies—guarding rigorously against both hyper-minimalist skepticism and unverified nostalgia.","hi":"प्रामाणिक काल-निर्धारण खगोलीय संदर्भों, पुरातत्व, कार्बन-डेटिंग और भाषा-विकास चारों के समन्वित प्रमाणों पर आधारित होता है।"}}]}}},"science":{"lexicon":[{"term":"Falsifiability (असत्यपनीयता)","def":{"en":"Karl Popper's demarcation criterion: a scientific claim must specify concrete observations capable of refuting it.","hi":"कार्ल पॉपर की कसौटी: कोई वैज्ञानिक सिद्धांत स्पष्ट बताता है कि कौन सा प्रेक्षण उसे गलत सिद्ध कर देगा।"}},{"term":"Emergence (उद्भव)","def":{"en":"Macroscopic laws, patterns, or symmetries that arise robustly from many interacting micro-parts yet cannot be trivially guessed from one isolated part.","hi":"सूक्ष्म घटकों की सामूहिक अंतःक्रिया से उत्पन्न होने वाले नए स्थूल गुण और नियम, जो अकेले घटक में नहीं दिखते।"}},{"term":"Do-Calculus (डू-कैलकुलस)","def":{"en":"Judea Pearl's formal graphical calculus separating true causal intervention P(Y | do(X)) from passive observational correlation P(Y | X).","hi":"जूडा पर्ल का कारण-गणित जो वास्तविक हस्तक्षेप को केवल निष्क्रिय सहसंबंध से अलग करता है।"}},{"term":"Renormalization (पुनर्सामान्यीकरण)","def":{"en":"Mathematical coarse-graining tracking how effective physical constants and laws change smoothly with observation scale.","hi":"अवलोकन के पैमाने के बदलने पर भौतिक स्थिरांकों और प्रभावी नियमों के परिवर्तन को मापने वाली विधि।"}}],"sources":["Karl Popper — The Logic of Scientific Discovery (1934)","Thomas Kuhn — The Structure of Scientific Revolutions (1962)","P. W. Anderson — 'More Is Different' (Science, 1972)","Judea Pearl — Causality (2009)","Claude Shannon — A Mathematical Theory of Communication (1948)"],"frontier":{"en":"The Crisis of High-Complexity Modeling: In climate ecosystems, macroeconomics, and deep neural networks with billions of parameters, classical single-variable falsification blurs—forcing science to invent new standards of causal interpretability, ensemble uncertainty, and out-of-distribution robustness.","hi":"उच्च-जटिलता मॉडलों की चुनौती: जलवायु पारिस्थितिकी, अर्थव्यवस्था और अरबों पैरामीटर वाले न्यूरल नेटवर्क में एकल-चर परीक्षण कठिन हो जाता है—जिससे विज्ञान को नए कारण-विश्लेषण और अनिश्चितता मानक गढ़ने पड़ रहे हैं।"},"levels":{"student":{"monograph":{"en":"Mature scientific literacy means understanding why science is trustworthy precisely because it never claims absolute infallibility. A textbook answer is only a snapshot of our best surviving hypothesis after thousands of attempts to break it. Every credible measurement comes paired with an error bar, every correlation demands a search for hidden confounding causes, and every bold claim requires independent replication by skeptics using different instruments.\n\nThinking scientifically also builds immunity against subtle self-deception. When you start with a hypothesis you genuinely want to be true, human confirmation bias silently selects supportive anecdotes. Blinded trials, pre-registered predictions, and Bayesian updating force honesty: if a surprising observation fits your rival theory ten times better than yours, your confidence must shift proportionally—even when that hurts your pride.","hi":"परिपक्व वैज्ञानिक दृष्टिकोण का अर्थ यह जानना है कि विज्ञान इसीलिए विश्वसनीय है क्योंकि वह कभी पूर्ण अचूकता का दावा नहीं करता। पाठ्यपुस्तक का नियम केवल उस सर्वश्रेष्ठ परिकल्पना का चित्र है जो उसे तोड़ने के हजारों प्रयासों के बाद भी जीवित बची हो। हर सटीक मापन के साथ त्रुटि-सीमा (Error Bar) होती है, और हर सहसंबंध के पीछे छिपे कारक की जाँच आवश्यक होती है।\n\nवैज्ञानिक चिंतन आत्म-भ्रम से भी बचाता है। जब हम किसी बात को सच मानना चाहते हैं, तो मन चुपचाप केवल अनुकूल उदाहरण चुन लेता है। इसलिए नियंत्रित प्रयोग, पूर्व-पंजीकृत अनुमान और बेजियन अद्यतन ईमानदारी सुनिश्चित करते हैं: यदि नया प्रमाण विरोधी सिद्धांत से बेहतर मेल खाए, तो विश्वास को उसी अनुपात में बदलना ही सत्य-निष्ठा है।"},"extraPillars":[{"title":{"en":"3. Orders of Magnitude & Fermi Estimation","hi":"३. परिमाण की कोटि व फर्मी अनुमान"},"body":{"en":"Expert scientists rapidly sanity-check wild claims using dimensional analysis and back-of-the-envelope Fermi estimates (powers of ten) before running expensive simulations.","hi":"अनुभवी वैज्ञानिक बड़े दावों की जांच तुरंत विमा-विश्लेषण और १० की घातों वाले त्वरित फर्मी अनुमानों से कर लेते हैं।"}},{"title":{"en":"4. Replication Crisis & Open Verification","hi":"४. पुनरावृत्ति संकट व खुला सत्यापन"},"body":{"en":"Sharing raw data, code, and negative results prevents publication bias and allows global communities to stress-test fragile statistical effects.","hi":"कच्चा डेटा, कोड और नकारात्मक परिणाम साझा करने से प्रकाशन पूर्वाग्रह घटता है और निष्कर्ष अधिक ठोस होते हैं।"}}]},"master":{"monograph":{"en":"Science evolves across distinct regimes. During 'normal science,' communities sharpen measurements and solve puzzles inside a shared paradigm—until stubborn anomalies accumulate and force a structural shift (heliocentrism, relativity, quantum mechanics, plate tectonics). Yet new paradigms rarely erase old ones; they reveal the old equations as exact limiting cases inside restricted domains (Newton emerges from Einstein at low velocity and weak curvature).\n\nSimultaneously, Complexity Science illuminates why nature organizes itself across nested scales. Near critical phase transitions—such as water boiling, magnets aligning, or neural avalanches firing—correlations stretch across the entire system, yielding universal power-law scaling laws independent of microscopic material details.","hi":"विज्ञान विभिन्न चरणों में आगे बढ़ता है। 'सामान्य विज्ञान' के दौरान शोधकर्ता स्वीकृत प्रतिमान में सटीकता बढ़ाते हैं, जब तक गंभीर विसंगतियाँ किसी नई वैज्ञानिक क्रांति (जैसे सापेक्षता या क्वांटम) को जन्म न दें। नया सिद्धांत पुराने को पूरी तरह मिटाता नहीं, बल्कि उसे एक सीमित क्षेत्र के विशेष मामले के रूप में समाहित कर लेता है।\n\nजटिलता विज्ञान दर्शाता है कि प्रकृति क्रांतिक बिंदुओं (Phase Transitions)—जैसे जल का उबलना या चुंबकीय संरेखण—पर कैसे सार्वभौमिक पावर-लॉ नियम दिखाती है जो सूक्ष्म पदार्थ के ब्योरे से स्वतंत्र होते हैं।"},"extraPillars":[{"title":{"en":"3. Ashby's Law of Requisite Variety","hi":"३. ऐशबी का आवश्यक विविधता नियम"},"body":{"en":"In cybernetics, a regulator can stabilize a complex environment only if its internal control repertoire possesses at least as much adaptive variety as the disturbances it faces.","hi":"साइबरनेटिक्स के अनुसार कोई नियंत्रण तंत्र जटिल पर्यावरण को तभी संतुलित रख सकता है जब उसके भीतर पर्याप्त अनुकूली विविधता हो।"}},{"title":{"en":"4. Non-Equilibrium Steady States","hi":"४. गैर-संतुलन स्थिर अवस्थाएँ"},"body":{"en":"Unlike closed boxes decaying into dead equilibrium, hurricanes, stars, and living cells sustain ordered form by continuously exporting entropy into their surroundings.","hi":"बंद बक्सों के विपरीत तारे, चक्रवात और जीवित कोशिकाएँ आसपास के वातावरण में एन्ट्रॉपी छोड़ते हुए अपनी सुव्यवस्थित संरचना बनाए रखती हैं।"}}]},"phd":{"monograph":{"en":"At the PhD epistemology frontier, information theory, computation, and physics merge into a single meta-language. Landauer's principle proves erasing a single classical bit of information inevitably dissipates at least k_B T ln(2) of heat into the environment—turning knowledge itself into a thermodynamic resource. Algorithmic Information Theory (Solomonoff, Kolmogorov, Chaitin) formalizes Occam's Razor mathematically: the optimal predictor assigns highest prior weight to the shortest executable program reproducing observations, though Chaitin's incompleteness proves exact minimal program length K(s) is uncomputable.\n\nMeanwhile, Kenneth Wilson's Renormalization Group reframes scientific ontology altogether: reality behaves as an Effective Field Theory tower where high-energy micro-details neatly decouple from low-energy laws, except inside fine-tuned relevant parameters like the Higgs mass or cosmological constant.","hi":"पीएचडी स्तर पर सूचना सिद्धांत, संगणना और भौतिकी एक ही महा-भाषा में मिल जाते हैं। लैन्डाउअर सिद्धांत सिद्ध करता है कि सूचना का एक बिट मिटाने पर न्यूनतम k_B T ln(2) ऊष्मा मुक्त होती है—जिससे ज्ञान स्वयं ऊष्मागतिकीय राशि बन जाता है। कोलमोगोरोव-सोलोमोनोफ सिद्धांत ऑकम के उस्तरे को गणितीय रूप देता है कि सबसे छोटा प्रोग्राम सर्वोत्तम व्याख्या है।\n\nकेनेथ विल्सन का पुनर्सामान्यीकरण समूह दर्शाता है कि वास्तविकता प्रभावी सिद्धांतों (Effective Theories) की एक सीढ़ी है जहाँ उच्च-ऊर्जा विवरण निम्न-ऊर्जा नियमों से स्वच्छ रूप से पृथक हो जाते हैं।"},"extraPillars":[{"title":{"en":"3. Algorithmic Probability & Universal Priors","hi":"३. एल्गोरिद्मिक प्रायिकता व सार्वभौमिक पूर्वधारणा"},"body":{"en":"Solomonoff induction proves compression and prediction are mathematically dual: discovering shorter structural laws minimizes cumulative forecasting error across computable universes.","hi":"सोलोमोनोफ आगमन सिद्ध करता है कि डेटा का संपीड़न और सटीक भविष्यवाणी गणितीय रूप से एक ही सिक्के के दो पहलू हैं।"}},{"title":{"en":"4. Structural Limits of Causal Identifiability","hi":"४. कारण-पहचान की संरचनात्मक सीमाएँ"},"body":{"en":"Even with infinite observational data, unmeasured confounders can render two opposite causal graphs empirically indistinguishable unless experimental intervention or instrumental variables break symmetry.","hi":"असीमित प्रेक्षण डेटा होने पर भी अज्ञात भ्रामक चरों की स्थिति में हस्तक्षेप प्रयोग के बिना दो विपरीत कारण-मॉडलों में भेद असंभव हो सकता है।"}}]}}},"quantum":{"lexicon":[{"term":"Superposition (अध्यारोपण)","def":{"en":"Coherent linear combination of basis quantum states α|0⟩ + β|1⟩ where complex phases interfere before measurement yields probabilities.","hi":"मूल क्वांटम अवस्थाओं का सुसंगत रैखिक संयोजन α|0⟩ + β|1⟩, जहाँ मापन से पहले तरंग-कलाएँ परस्पर व्यतिकरण करती हैं।"}},{"term":"Entanglement (क्वांटम उलझाव)","def":{"en":"Non-separable composite quantum state |Ψ⟩_AB that cannot be factored into independent states of A and B, producing correlations violating Bell's inequality.","hi":"ऐसी अविभाज्य संयुक्त क्वांटम अवस्था जिसे अलग-अलग कणों के गुणनफल में नहीं बाँटा जा सकता।"}},{"term":"Decoherence (डिकोहेरेंस)","def":{"en":"Rapid leakage of quantum phase coherence into surrounding environmental degrees of freedom, suppressing interference and producing classical-looking statistics.","hi":"पर्यावरण के साथ अंतःक्रिया से क्वांटम कला-सुसंगति का तीव्र क्षय, जिससे स्थूल जगत शास्त्रीय प्रतीत होता है।"}},{"term":"Gauge Symmetry (गेज सममिति)","def":{"en":"Local phase or internal-space invariance demanding mediating force fields (photons, gluons, W/Z bosons) to preserve covariance.","hi":"स्थानीय आंतरिक सममिति जो बल-वाहक क्षेत्रों (फोटॉन, ग्लूऑन, W/Z) के अस्तित्व को अनिवार्य बनाती है।"}}],"sources":["P. A. M. Dirac — The Principles of Quantum Mechanics (1930)","John S. Bell — 'On the Einstein Podolsky Rosen Paradox' (1964)","Wojciech Zurek — Decoherence & Quantum Darwinism","Steven Weinberg — The Quantum Theory of Fields (Vol. 1–3)","Juan Maldacena — AdS/CFT Correspondence (1998)"],"frontier":{"en":"The Measurement Problem & Quantum Gravity: Unitary Schrödinger evolution never collapses a superposition, yet laboratories record definite single outcomes. Whether nature chooses Everettian branching, Bohmian guidance, spontaneous collapse (GRW), or relational/QBist updates remains hotly debated—alongside how smooth curved spacetime emerges from discrete Planck-scale quantum entanglement.","hi":"मापन समस्या व क्वांटम गुरुत्व: श्रोडिंगर समीकरण तरंग-फलन को कभी संकुचित नहीं करता, किंतु प्रयोगशाला में हमें निश्चित एकल परिणाम मिलते हैं। बहु-जगत (Everett), बोहमियन तरंग, GRW या रिलेशनल व्याख्या में से कौन अंतिम सत्य है—यह आज भी भौतिकी का सबसे गहरा खुला प्रश्न है।"},"levels":{"student":{"monograph":{"en":"Classical intuition assumes every object possesses definite position and speed simultaneously even when nobody looks. Quantum mechanics overturns that comfort completely: before observation, microscopic nature travels as a complex wave of possibilities whose amplitude can cancel itself out or reinforce itself—just like ripples overlapping on a dark pond.\n\nFire single electrons one at a time through two narrow slits onto a detector screen. Each arrival flashes as a crisp single dot, yet after thousands of electrons pass separately, bright and dark interference stripes appear! If you secretly place a detector to check which slit each electron entered, the stripes vanish immediately. That single experiment reveals the heart of the quantum world: Nature tracks indistinguishable histories via wave amplitudes, and acquiring 'which-way' information destroys coherent interference.","hi":"हमारी दैनिक समझ मानती है कि कोई भी वस्तु देखे बिना भी निश्चित स्थान और गति पर होती है। क्वांटम यांत्रिकी इस धारणा को पलट देती है: मापन से पहले सूक्ष्म प्रकृति संभावनाओं की जटिल तरंग के रूप में चलती है जिसके शिखर परस्पर जुड़ते या कटते हैं।\n\nदो सूक्ष्म छिद्रों से एक-एक करके इलेक्ट्रॉन छोड़ने पर प्रत्येक इलेक्ट्रॉन स्क्रीन पर एक बिंदु के रूप में गिरता है, किंतु हजारों इलेक्ट्रॉनों के बाद चमकदार और काली व्यतिकरण पट्टियाँ उभर आती हैं! यदि आप यह देखने के लिए संसूचक लगा दें कि इलेक्ट्रॉन किस छिद्र से गुज़रा, तो पट्टियाँ तुरंत गायब हो जाती हैं।"},"extraPillars":[{"title":{"en":"3. Quantized Energy & Atomic Stability","hi":"३. ऊर्जा का क्वांटीकरण व परमाणु स्थायित्व"},"body":{"en":"In classical physics, orbiting electrons would radiate away energy and collapse into the nucleus in fractions of a nanosecond. Standing electron waves permit only discrete resonant shells, stabilizing all chemistry and starlight spectra.","hi":"शास्त्रीय भौतिकी के अनुसार घूमता इलेक्ट्रॉन क्षण भर में नाभिक में गिर जाना चाहिए था; केवल स्थिर अनुनादी तरंग-कक्षकों के कारण परमाणु और संपूर्ण रसायन स्थिर हैं।"}},{"title":{"en":"4. Spin & Pauli Exclusion Architecture","hi":"४. स्पिन व पाउली अपवर्जन सिद्धांत"},"body":{"en":"Two identical fermions (like electrons) cannot occupy the exact same quantum state—creating electron shells, chemical valence, solid matter rigidity, and preventing white-dwarf stars from collapsing under gravity.","hi":"दो समान फर्मियॉन (जैसे इलेक्ट्रॉन) एक ही क्वांटम अवस्था में नहीं रह सकते—इसी से आवर्त सारणी, ठोस पदार्थ की कठोरता और श्वेत वामन तारों का संतुलन बना रहता है।"}}]},"master":{"monograph":{"en":"Formally, quantum mechanics replaces phase-space coordinates with complex Hilbert space vectors |ψ⟩ and Hermitian operators Â. Time evolution is strictly reversible and unitary (U = e^{−iĤt/ℏ}), preserving total probability norm. Non-commuting observables ([x̂, p̂] = iℏ, [Ŝ_x, Ŝ_y] = iℏŜ_z) make simultaneous sharp eigenstates mathematically impossible.\n\nTwo milestones expose how radically quantum reality departs from local realism. First, John Bell's 1964 inequality—confirmed by Aspect, Clauser, and Zeilinger's loophole-free experiments—proves that entangled correlations cannot be explained by any pre-written local instructions hidden inside particles. Second, environmental decoherence (Zurek) explains why macroscopic cats are never seen alive-and-dead: air molecules and thermal photons entangle with macroscopic objects in ~10⁻²⁰ seconds, washing out visible cross-terms while preserving global entanglement.","hi":"गणितीय रूप से क्वांटम यांत्रिकी अवस्थाओं को जटिल हिल्बर्ट समष्टि सदिश |ψ⟩ और प्रेक्षणियों को हर्मिटियन ऑपरेटर Â बनाती है। समय-विकास पूर्णतः एकात्मक (Unitary) होता है। गैर-क्रमविनिमेय ऑपरेटर ([x̂, p̂] = iℏ) सिद्ध करते हैं कि स्थिति और संवेग एक साथ पूर्णतः निश्चित नहीं हो सकते।\n\nजॉन बेल के १९६४ के प्रमेय और नोबेल-पुरस्कृत प्रयोगों ने सिद्ध किया कि क्वांटम उलझाव को किसी स्थानीय गुप्त निर्देश से नहीं समझाया जा सकता। वहीं पर्यावरणीय डिकोहेरेंस बताता है कि स्थूल वस्तुएँ हमें शास्त्रीय क्यों दिखती हैं—वायु कण और फोटॉन सूक्ष्मतम क्षण में उनसे उलझकर व्यतिकरण पदों को अदृश्य कर देते हैं।"},"extraPillars":[{"title":{"en":"3. Quantum Error Correction & Entanglement Structure","hi":"३. क्वांटम त्रुटि सुधार व उलझाव संरचना"},"body":{"en":"Because unknown quantum states cannot be copied (No-Cloning Theorem), fault-tolerant quantum computers encode logical qubits non-locally across entangled surface-code patches.","hi":"अज्ञात क्वांटम अवस्था की प्रतिलिपि नहीं बन सकती (नो-क्लोनिंग प्रमेय), अतः क्वांटम कंप्यूटर सूचना को अनेक उलझे क्यूबिट में वितरित कर सुरक्षित रखते हैं।"}},{"title":{"en":"4. Berry Phase & Geometric Quantum Memory","hi":"४. बेरी कला व ज्यामितीय क्वांटम स्मृति"},"body":{"en":"When a quantum Hamiltonian cycles adiabatically around a closed loop in parameter space, the wavefunction acquires a purely geometric phase dependent only on enclosed curvature—driving topological materials.","hi":"पैरामीटर समष्टि में चक्रीय परिवर्तन के बाद तरंग-फलन को केवल मार्ग की वक्रता पर निर्भर ज्यामितीय कला (Berry Phase) प्राप्त होती है।"}}]},"phd":{"monograph":{"en":"In full relativistic Quantum Field Theory (QFT), the very concept of a localized 'particle' dissolves into a secondary bookkeeping label. Fundamental reality consists of operator-valued fields spanning all of spacetime—electron fields, quark fields, electromagnetic fields—whose vacuum state |Ω⟩ teems with non-vanishing zero-point fluctuations and entanglement across spacelike horizons (Reeh–Schlieder theorem). Scattering amplitudes emerge from summing infinitely many Feynman path-integral histories weighted by exp(iS/ℏ), regularized via Wilsonian effective field theory.\n\nAt the deepest contemporary edge, quantum information theory and gravitational geometry fuse unexpectedly. The Ryu–Takayanagi formula shows entanglement entropy across a region of a boundary conformal field theory literally equals minimal horizon area inside a higher-dimensional anti-de Sitter bulk. Together with quantum error-correcting tensor networks, this suggests smooth spacetime itself is not fundamental—it may be a macroscopic hologram stitched together by quantum entanglement.","hi":"पूर्ण सापेक्षिक क्वांटम क्षेत्र सिद्धांत (QFT) में 'कण' की धारणा भी मूल नहीं रहती; मूल वास्तविकता संपूर्ण दिक्-काल में व्याप्त ऑपरेटर-क्षेत्र (इलेक्ट्रॉन, क्वार्क, विद्युत-चुंबकीय क्षेत्र) हैं, जिनका निर्वात भी शून्य-बिंदु कंपन और उलझाव से भरा होता है (री-श्लीडर प्रमेय)।\n\nआधुनिक शोध के शिखर पर क्वांटम सूचना और गुरुत्वीय ज्यामिति एक हो रहे हैं। रियू-ताकायानागी सूत्र दर्शाता है कि सीमा पर क्वांटम उलझाव एन्ट्रॉपी आंतरिक दिक्-काल के न्यूनतम क्षेत्रफल के समानुपाती है—जिसका अर्थ है कि स्वयं दिक्-काल क्वांटम उलझाव के धागों से बुना हुआ होलोग्राफिक उद्भव हो सकता है।"},"extraPillars":[{"title":{"en":"3. Reeh–Schlieder Vacuum Entanglement","hi":"३. री-श्लीडर निर्वात उलझाव प्रमेय"},"body":{"en":"Even the empty QFT Minkowski vacuum is cyclically entangled across arbitrarily distant spacelike regions—local operations inside one lab can theoretically prepare approximations to any global field state.","hi":"QFT का शून्य निर्वात भी दूरी के बावजूद गहन रूप से उलझा होता है, जिससे निर्वात केवल 'रिक्त स्थान' नहीं बल्कि एक समृद्ध क्वांटम संरचना सिद्ध होता है।"}},{"title":{"en":"4. Spontaneous Symmetry Breaking & Higgs Field","hi":"४. स्वतः सममिति भंग व हिग्स क्षेत्र"},"body":{"en":"The electroweak vacuum sits in a Mexican-hat potential minimum with non-zero expectation value ⟨H⟩ ≈ 246 GeV, giving W/Z bosons and fundamental fermions their inertial mass without violating local gauge invariance.","hi":"हिग्स क्षेत्र के शून्येतर निर्वात मान (२४६ GeV) के कारण गेज सममिति भंग हुए बिना कणों को द्रव्यमान प्राप्त होता है।"}}]}}},"physics":{"lexicon":[{"term":"Stationary Action (स्थिर क्रिया)","def":{"en":"Physical paths extremize the integrated Lagrangian S = ∫(T − V)dt; classical motion balances kinetic and potential histories.","hi":"प्रकृति केवल वह पथ चुनती है जहाँ क्रिया समाकल S = ∫(T − V)dt स्थिर/न्यूनतम हो।"}},{"term":"Geodesic (जियोडेसिक)","def":{"en":"The straightest possible worldline through curved 4D Lorentzian spacetime followed by freely falling bodies and light rays.","hi":"वक्र ४-आयामी दिक्-काल में मुक्त रूप से गिरते पिंडों या प्रकाश द्वारा तय किया जाने वाला सरलतम पथ।"}},{"term":"Entropy (एन्ट्रॉपी)","def":{"en":"Statistical measure S = k_B ln Ω counting microscopic particle arrangements matching one macroscopic observable state.","hi":"किसी स्थूल अवस्था के अनुरूप सूक्ष्म विन्यासों की संख्या Ω का लघुगणक माप।"}},{"term":"Noether Current (नोदर धारा)","def":{"en":"The exact conserved quantity guaranteed by Emmy Noether's theorem for every continuous differentiable symmetry of a physical action.","hi":"एमी नोदर के प्रमेय द्वारा प्रत्येक सतत सममिति से प्राप्त सटीक संरक्षित भौतिक राशि।"}}],"sources":["Emmy Noether — Invariante Variationsprobleme (1918)","Albert Einstein — Die Feldgleichungen der Gravitation (1915)","Ludwig Boltzmann — Lectures on Gas Theory (1896)","Ted Jacobson — Thermodynamics of Spacetime (1995)"],"frontier":{"en":"Is Gravity Fundamental or Emergent Thermodynamics? Einstein's equations emerge identically from horizon entropy laws (δQ = T dS), raising the radical possibility that spacetime curvature is not a quantized fundamental field like the photon, but an emergent statistical elasticity of deeper microscopic information.","hi":"क्या गुरुत्व मूल बल है या ऊष्मागतिकीय उद्भव? आइंस्टीन के क्षेत्र समीकरण क्षितिज एन्ट्रॉपी नियम (δQ = T dS) से स्वतः निकल आते हैं—जिससे प्रश्न उठता है कि क्या दिक्-काल वक्रता सूक्ष्म सूचना की सांख्यिकीय लोच मात्र है?"},"levels":{"student":{"monograph":{"en":"Physics searches for deep unity beneath bewildering surface variety. The same gravitational law that arcs a tossed pebble guides the Moon around Earth and binds superclusters across millions of light-years. James Clerk Maxwell united electricity, magnetism, and optics into four compact equations predicting that light itself is a self-sustaining electromagnetic ripple traveling at c.\n\nThermodynamics completes that picture by introducing direction. While mechanical laws happily run backward in a movie, cream never un-mixes from coffee and broken glass never leaps back into a goblet. Entropy—the overwhelming statistical preference of chaotic arrangements over rare ordered ones—gives time its relentless arrow from birth to decay.","hi":"भौतिक विज्ञान सतही विविधता के भीतर गहरी एकता खोजता है। वही गुरुत्व जो फेंके गए पत्थर को पृथ्वी पर झुकाता है, चंद्रमा को कक्षा में रखता है और आकाशगंगाओं को बांधता है। मैक्सवेल ने विद्युत, चुंबकत्व और प्रकाश को एक ही समीकरण तंत्र में पिरोया।\n\nऊष्मागतिकी इस चित्र में समय की दिशा जोड़ती है। यांत्रिक समीकरण समय में आगे-पीछे दोनों चल सकते हैं, किंतु दूध में घुली चाय कभी स्वयं अलग नहीं होती। एन्ट्रॉपी—अव्यवस्थित विन्यासों की अत्यधिक सांख्यिकीय प्राथमिकता—ही समय को उसका एकतरफा तीर देती है।"},"extraPillars":[{"title":{"en":"3. Equivalence Principle of Gravity","hi":"३. गुरुत्व का तुल्यता सिद्धांत"},"body":{"en":"Inside a windowless elevator, uniform gravitational pull and constant rocket acceleration are indistinguishable—the key clue leading Einstein from force-gravity to curved spacetime geometry.","hi":"बिना खिड़की वाले कक्ष में समान गुरुत्व और त्वरण में भेद नहीं किया जा सकता—यही विचार आइंस्टीन को वक्र दिक्-काल तक ले गया।"}},{"title":{"en":"4. Conservation Laws as Bookkeeping","hi":"४. संरक्षण नियम व प्रकृति की सटीकता"},"body":{"en":"Energy, momentum, angular momentum, and charge never vanish—they merely transform between kinetic motion, fields, mass (E=mc²), and thermal radiation.","hi":"ऊर्जा, संवेग, कोणीय संवेग और आवेश कभी नष्ट नहीं होते; वे केवल एक रूप से दूसरे रूप में रूपांतरित होते हैं।"}}]},"master":{"monograph":{"en":"Beneath Newton's vector forces lies the far deeper Lagrangian and Hamiltonian formulation of mechanics. Every physical system carries a scalar Action integral S = ∫L dt; nature explores every conceivable path and follows the trajectory along which tiny variations leave S unchanged (δS = 0). Emmy Noether crowned this framework by proving symmetries dictate conservation: shift the universe in time and energy stays constant; shift in space and momentum holds; rotate smoothly and angular momentum survives.\n\nIn General Relativity, gravity ceases to be a force acting across space. Stress-energy density T_μν actively curves the four-dimensional Lorentzian metric g_μν, and free bodies follow straightest geodesics—experiencing zero local force while diverging via tidal Riemann curvature.","hi":"न्यूटन के बल-समीकरणों के नीचे लाग्रांजियन और हैमिल्टनियन यांत्रिकी का गहरा सौंदर्य निहित है। प्रकृति प्रत्येक पथ को तोलकर वह मार्ग चुनती है जहाँ क्रिया समाकल S स्थिर (δS = 0) हो। एमी नोदर ने सिद्ध किया कि सममिति ही संरक्षण नियमों की जननी है।\n\nसामान्य सापेक्षता में गुरुत्व कोई खिंचाव बल नहीं है: ऊर्जा-संवेग T_μν दिक्-काल की ज्यामिति g_μν को मोड़ता है और मुक्त पिंड उस वक्र सतह पर सरलतम जियोडेसिक पथ पर चलते हैं।"},"extraPillars":[{"title":{"en":"3. Gravitational Waves & Interferometry","hi":"३. गुरुत्वीय तरंगें व लेज़र इंटरफेरोमेट्री"},"body":{"en":"Accelerating asymmetric masses ripple spacetime itself at c. LIGO detects strains h ~ 10⁻²¹—less than a thousandth of a proton diameter stretched across 4-kilometer arms.","hi":"त्वरित भारी पिंड स्वयं दिक्-काल में तरंगें उत्पन्न करते हैं; LIGO प्रोटॉन के हजारवें भाग से भी सूक्ष्म खिंचाव माप लेता है।"}},{"title":{"en":"4. Liouville's Theorem & Phase-Space Fluid","hi":"४. लियुविल प्रमेय व फेज़-स्पेस संरक्षण"},"body":{"en":"Hamiltonian dynamics flows like an incompressible fluid in phase space: while shapes distort wildly under chaos, total enclosed volume remains strictly conserved.","hi":"हैमिल्टनियन गति फेज़-समष्टि में असंपीड्य द्रव की भाँति बहती है—आकृति बदलती है, पर कुल आयतन स्थिर रहता है।"}}]},"phd":{"monograph":{"en":"At the PhD horizon, theoretical physics confronts deep cracks in both perturbative gravity and equilibrium thermodynamics. Quantizing the Einstein–Hilbert action directly generates infinitely many non-renormalizable counterterms above the Planck scale (1.22×10¹⁹ GeV). Yet black holes themselves drop luminous breadcrumbs: Bekenstein and Hawking proved their entropy scales strictly with horizon area A/(4Gℏ) rather than enclosed volume—implying maximal information density in nature is holographic.\n\nMeanwhile, condensed-matter physics reveals topological invariants (Chern numbers, Berry curvature, braiding anyons) surviving smooth noise without local symmetry breaking, while exact fluctuation theorems (Crooks, Jarzynski) uncover rigorous equalities governing living cells and molecular motors pushed violently far from thermodynamic equilibrium.","hi":"पीएचडी स्तर पर सैद्धांतिक भौतिकी पर्टर्बेटिव गुरुत्व और संतुलन ऊष्मागतिकी की गहरी सीमाओं से टकराती है। प्लांक ऊर्जा से ऊपर आइंस्टीन-हिल्बर्ट क्रिया अनंत काउंटरटर्म माँगती है। फिर भी ब्लैक होल संकेत देते हैं कि एन्ट्रॉपी आयतन के बजाय क्षितिज क्षेत्रफल A/(4Gℏ) के समानुपाती होती है—अर्थात् प्रकृति में अधिकतम सूचना होलोग्राफिक है।\n\nउधर टोपोलॉजिकल चरण (चेर्न संख्या, एनीऑन) और जारज़िंस्की गैर-संतुलन समीकरण सूक्ष्म अराजकता में भी सटीक अपरिवर्तनीय नियम प्रकट करते हैं।"},"extraPillars":[{"title":{"en":"3. Penrose Weyl Curvature Hypothesis","hi":"३. पेनरोज़ वेइल वक्रता परिकल्पना"},"body":{"en":"To explain our astonishingly low-entropy Big Bang, Penrose noted tidal Weyl curvature vanished near the initial boundary while diverging wildly inside late black holes—providing a geometric arrow of time.","hi":"अत्यंत निम्न-एन्ट्रॉपी बिग बैंग को समझाने हेतु पेनरोज़ ने दर्शाया कि आरंभ में ज्वारीय वेइल वक्रता लगभग शून्य थी और अंत में ब्लैक होल में अनंत हो जाती है।"}},{"title":{"en":"4. Anomalies & Topological Obstructions","hi":"४. क्वांटम विसंगतियाँ व टोपोलॉजिकल अवरोध"},"body":{"en":"When a symmetry holds classically yet fails upon path-integral quantization (chiral anomaly), it drives real phenomena like neutral pion decay and enforces anomaly cancellation across Standard Model fermion generations.","hi":"जब कोई सममिति शास्त्रीय स्तर पर मान्य हो पर क्वांटम करने पर टूट जाए, तो उसे क्वांटम विसंगति कहते हैं—यही मानक मॉडल के कण-संतुलन की रक्षा करती है।"}}]}}},"mathematics":{"lexicon":[{"term":"Isomorphism (तुल्याकारिता)","def":{"en":"A structure-preserving bijection between two mathematical systems showing they are the exact same abstract architecture dressed in different notation.","hi":"दो गणितीय तंत्रों के बीच ऐसा संरचना-संरक्षक संबंध जो सिद्ध करे कि दोनों मूलतः एक ही संरचना के दो रूप हैं।"}},{"term":"Antya-saṃskāra (अंत्य-संस्कार)","def":{"en":"Kerala School asymptotic rational remainder added to truncated infinite series for π/4 to accelerate convergence dramatically.","hi":"केरल गणित संप्रदाय द्वारा π/4 की अनंत श्रेणी के अंत में जोड़ा गया त्रुटि-सुधार पद जो अभिसरण को अत्यंत तेज़ कर देता है।"}},{"term":"Incompleteness (अपूर्णता)","def":{"en":"Gödel's theorem proving no consistent axiomatic system strong enough for arithmetic can prove every true arithmetic statement inside itself.","hi":"गोडेल का प्रमेय कि अंकगणित जितना समृद्ध कोई भी सुसंगत तंत्र अपने भीतर के सभी सत्य कथनों को सिद्ध नहीं कर सकता।"}},{"term":"Manifold (मैनिफोल्ड)","def":{"en":"A topological space that looks flat like Euclidean space up close yet curves globally (sphere, torus, 4D spacetime).","hi":"ऐसी समष्टि जो सूक्ष्म स्तर पर सपाट यूक्लिडियन दिखे किंतु समग्र रूप से वक्र हो (जैसे गोला या ४-आयामी दिक्-काल)।"}}],"sources":["Mādhava of Saṅgamagrāma & Jyeṣṭhadeva — Yuktibhāṣā (1530 CE)","Kurt Gödel — Über formal unentscheidbare Sätze (1931)","Évariste Galois — Group Theory & Solvability (1832)","Bernhard Riemann — Über die Anzahl der Primzahlen (1859)","Grigori Perelman — Ricci Flow & Poincaré Conjecture (2002–2003)"],"frontier":{"en":"The Riemann Hypothesis & P vs. NP: Do all non-trivial zeros of the Riemann zeta function ζ(s) lie strictly on the critical line Re(s) = 1/2—governing the exact distribution of prime numbers? And can verifying a proof quickly ever guarantee finding it quickly (P = NP)?","hi":"रीमान परिकल्पना एवं P बनाम NP: क्या रीमान ज़ीटा फलन ζ(s) के सभी गैर-तुच्छ शून्य Re(s) = 1/2 रेखा पर स्थित हैं? और क्या किसी हल को तेज़ी से जाँच पाने का अर्थ उसे तेज़ी से खोज पाना भी होता है?"},"levels":{"student":{"monograph":{"en":"Mathematics is often mis-taught as memorizing mechanical recipes. Real mathematics is the art of seeing eternal structural necessity. When you prove infinitely many prime numbers exist using Euclid's three-line contradiction, you do not 'estimate' it—you hold certainty across all galaxies and all futures.\n\nNotice how each branch unlocks a distinct lens on reality: Geometry measures space and invariance; Algebra extracts abstract relationships independent of specific numbers; Calculus reads smooth instantaneous motion and accumulation; and Probability tames genuine uncertainty without surrendering rigor.","hi":"गणित को अक्सर केवल सूत्रों के रटने के रूप में पढ़ाया जाता है। वास्तविक गणित शाश्वत संरचनात्मक आवश्यकता को देखने की कला है। जब आप यूक्लिड के तर्क से सिद्ध करते हैं कि अभाज्य संख्याएँ अनंत हैं, तो यह केवल अनुमान नहीं बल्कि सभी काल और लोकों के लिए अटल सत्य होता है।\n\nप्रत्येक शाखा एक नया नेत्र खोलती है: ज्यामिति स्थान और अपरिवर्तनशीलता मापती है; बीजगणित अमूर्त संबंध निकालता है; कलन तात्कालिक गति पढ़ता है; और प्रायिकता अनिश्चितता को तर्क में बांधती है।"},"extraPillars":[{"title":{"en":"3. Prime Numbers as Multiplicative Atoms","hi":"३. अभाज्य संख्याएँ: अंकगणित के परमाणु"},"body":{"en":"The Fundamental Theorem of Arithmetic guarantees every positive integer factors uniquely into primes—forming the indestructible core behind modern RSA and elliptic-curve cryptography.","hi":"प्रत्येक धनात्मक पूर्णांक अभाज्य संख्याओं के अद्वितीय गुणनफल में टूटता है—यही गुण आधुनिक डिजिटल सुरक्षा का आधार है।"}},{"title":{"en":"4. Matrix Transformations & Linear Geometry","hi":"४. मैट्रिक्स रूपांतरण व रैखिक ज्यामिति"},"body":{"en":"Matrices are not dead grids of numbers; they are active geometric operators that rotate, shear, stretch, and project high-dimensional worlds.","hi":"मैट्रिक्स केवल संख्याओं की सारणी नहीं, बल्कि बहु-आयामी समष्टि को घुमाने, खींचने और प्रक्षेपित करने वाले सक्रिय ज्यामितीय ऑपरेटर हैं।"}}]},"master":{"monograph":{"en":"At graduate depth, isolated branches fuse into single majestic symmetries. Galois realized why no general radical formula exists for quintic equations by mapping root permutations to solvable vs. non-solvable finite groups (A₅ is simple and non-abelian). Complex analysis reveals miraculous rigidity: differentiating a complex function once guarantees it is infinitely differentiable and analytic.\n\nHistorically, the Kerala School (Mādhava, Nīlakaṇṭha, Jyeṣṭhadeva) achieved one of humanity's finest mathematical breakthroughs between 1350 and 1550 CE. Seeking ultra-precise astronomical sine tables, they derived power series expansions for arctan(x), sin(x), and cos(x) alongside explicit asymptotic remainder formulas (Antya-saṃskāra) that compress π convergence from millions of terms to mere dozens.","hi":"स्नातकोत्तर स्तर पर गणित की अलग शाखाएँ भव्य सममितियों में एक हो जाती हैं। गैल्वॉ ने मूलों के क्रमचय को समूह सिद्धांत से जोड़कर सिद्ध किया कि पाँचवीं घात के सामान्य समीकरण का मूल-सूत्र क्यों नहीं हो सकता।\n\nऐतिहासिक रूप से केरल गणित संप्रदाय (माधव, नीलकंठ, ज्येष्ठदेव) ने १३५०–१५५० ई. में यूरोप से ढाई सौ वर्ष पहले arctan(x), sin(x), cos(x) की अनंत श्रेणियाँ और उनके अंत्य-संस्कार त्रुटि-सुधार पद सिद्ध कर ११ दशमलव स्थानों तक शुद्ध π प्राप्त किया।"},"extraPillars":[{"title":{"en":"3. Fourier Decomposition of Signals","hi":"३. फूरियर अपघटन व तरंग विश्लेषण"},"body":{"en":"Virtually any complex signal—voice, earthquake tremor, or quantum packet—decomposes cleanly into pure orthogonal sine frequencies revealing hidden harmonic structure.","hi":"ध्वनि, भूकंप या क्वांटम तरंग—कोई भी जटिल संकेत शुद्ध आवृत्ति तरंगों (Sine Harmonics) के योग में विभक्त हो जाता है।"}},{"title":{"en":"4. Non-Euclidean Curved Geometries","hi":"४. गैर-यूक्लिडियन वक्र ज्यामिति"},"body":{"en":"Dropping Euclid's parallel postulate births spherical (positive curvature) and hyperbolic (negative curvature) geometries—the exact language Einstein needed for General Relativity.","hi":"समांतर अभिगृहीत छोड़ने पर गोलीय और अतिपरवलयिक ज्यामिति जन्म लेती हैं—जो सामान्य सापेक्षता की वास्तविक भाषा बनीं।"}}]},"phd":{"monograph":{"en":"Twentieth-century metamathematics shattered the dream of a single self-contained, complete axiomatic heaven. Gödel's First and Second Incompleteness Theorems encode formal proofs as arithmetic integers, constructing a self-referential sentence saying 'I am not provable in system T'—proving semantic mathematical truth strictly outruns mechanical provability.\n\nYet mathematics responded with soaring structural unification. Grothendieck reshaped algebraic geometry through Schemes and Topoi, while Category Theory replaced set membership with universal arrow/functorial relationships. Today, the Langlands Program weaves number theory, Galois representations, and harmonic analysis into a grand Rosetta Stone, hinting that deep truths across completely different mathematical universes are reflections of one underlying symmetry.","hi":"बीसवीं सदी के मेटा-गणित ने एक पूर्ण व स्व-प्रमाणित प्रणाली के स्वप्न को तोड़ दिया। गोडेल के प्रमेयों ने सिद्ध किया कि गणितीय सत्य सदैव यांत्रिक सिद्धता (Provability) से व्यापक होता है।\n\nफिर भी आधुनिक गणित ने अद्वितीय एकीकरण साधा। ग्रोथेंडिक के टोपोई और कैटेगरी थ्योरी ने तत्वों के बजाय संबंध-तीरों (Morphisms) को आधार बनाया। लैंगलैंड्स प्रोग्राम संख्या सिद्धांत और हार्मोनिक विश्लेषण के बीच भव्य 'रोज़ेटा स्टोन' पुल तैयार कर रहा है।"},"extraPillars":[{"title":{"en":"3. Random Matrix Theory & Zeta Zeros","hi":"३. रैंडम मैट्रिक्स व ज़ीटा शून्यों की गूँज"},"body":{"en":"Hugh Montgomery and Freeman Dyson discovered spacings between zeros of ζ(s) follow the exact same eigenvalue repulsion statistics (GUE) as heavy chaotic quantum nuclei.","hi":"अभाज्य संख्याओं से जुड़े रीमान ज़ीटा शून्यों की दूरी भारी क्वांटम नाभिकों के ऊर्जा-स्तरों जैसी सांख्यिकीय समानता दर्शाती है।"}},{"title":{"en":"4. Homotopy Type Theory (Univalent Foundations)","hi":"४. होमोटोपी टाइप थ्योरी व कंप्यूटर प्रमाण"},"body":{"en":"By identifying mathematical types with topological spaces and equality proofs with continuous paths, HoTT bridges formal proof assistants (Lean/Coq) with geometric intuition.","hi":"HoTT गणितीय प्रकारों को टोपोलॉजिकल समष्टि और समानता प्रमाणों को सतत पथ मानकर औपचारिक कंप्यूटर सत्यापन को ज्यामिति से जोड़ता है।"}}]}}},"chemistry":{"lexicon":[{"term":"Chirality (काइरैलिटी)","def":{"en":"Geometric handedness where a molecule and its mirror image cannot be superimposed—crucial in drug action and DNA/protein architecture.","hi":"आणविक दर्पण-विषमता जिसमें अणु और उसका प्रतिबिंब एक-दूसरे पर अध्यारोपित नहीं हो सकते।"}},{"term":"Gibbs Energy (गिब्स ऊर्जा)","def":{"en":"ΔG = ΔH − TΔS combines enthalpy heat and entropy disorder to determine chemical spontaneity at constant temperature and pressure.","hi":"स्थिर ताप व दाब पर किसी रासायनिक अभिक्रिया की स्वतः दिशा तय करने वाली ऊर्जा राशि ΔG = ΔH − TΔS।"}},{"term":"Conical Intersection (शंकु-प्रतिच्छेदन)","def":{"en":"Degenerate crossing point between electronic energy surfaces enabling ultrafast radiationless transitions in photochemistry.","hi":"दो इलेक्ट्रॉनिक ऊर्जा सतहों का मिलन बिंदु जो फेम्टोसेकंड प्रकाश-रासायनिक क्षय संभव बनाता है।"}},{"term":"HOMO / LUMO","def":{"en":"Highest Occupied and Lowest Unoccupied Molecular Orbitals—the frontier electronic edges governing nearly all organic chemical reactivity.","hi":"अधिकतम भरा और न्यूनतम खाली आणविक कक्षक, जो अधिकांश रासायनिक अभिक्रियाओं को नियंत्रित करते हैं।"}}],"sources":["Linus Pauling — The Nature of the Chemical Bond (1939)","R. B. Woodward & Roald Hoffmann — Conservation of Orbital Symmetry","Walter Kohn & Lu Jeu Sham — Self-Consistent DFT Equations (1965)","Omar Yaghi — Reticular Chemistry & Metal-Organic Frameworks"],"frontier":{"en":"The Prebiotic Homochirality Enigma: Laboratory soups easily generate equal 50/50 racemic mixtures of left- and right-handed amino acids, yet every known organism on Earth runs exclusively on L-amino acids and D-sugars. How did an early planet break mirror symmetry cleanly enough to bootstrap life?","hi":"पूर्व-जैविक समकाइरलता का रहस्य: प्रयोगशाला में अमीनो अम्ल ५०/५० मिश्रित रूप में बनते हैं, किंतु पृथ्वी पर संपूर्ण जीवन केवल L-अमीनो अम्ल और D-शर्करा से चलता है। आरंभिक पृथ्वी ने यह दर्पण सममिति कैसे तोड़ी?"},"levels":{"student":{"monograph":{"en":"Chemistry sits at the dramatic hinge connecting invisible quantum wavefunctions to every touchable thing—breathable oxygen, steel bridges, ink, fragrances, and living neurons. All of this bewildering diversity grows out of just ~90 naturally occurring atoms arranging outer valence electrons to lower total energy.\n\nWatch water carefully to see chemistry's elegance: oxygen pulls shared electrons slightly harder than hydrogen, making water bent and polar. That tiny charge imbalance births hydrogen bonding—causing ice to float, oceans to buffer Earth's climate, and proteins to fold cleanly inside cells.","hi":"रसायन विज्ञान अदृश्य क्वांटम तरंगों और स्पर्श योग्य जगत के बीच का सेतु है। ऑक्सीजन, इस्पात, सुगंध और जीवित न्यूरॉन—सब कुछ लगभग ९० प्राकृतिक तत्वों के संयोजी इलेक्ट्रॉनों की साझेदारी से निर्मित है।\n\nजल के एक छोटे अणु में ही अद्भुत कौशल दिखता है: ध्रुवीयता से बने हाइड्रोजन बंध बर्फ को पानी पर तैराते हैं, महासागरों में ऊष्मा संचित करते हैं और कोशिकाओं के भीतर प्रोटीन को सही आकार देते हैं।"},"extraPillars":[{"title":{"en":"3. Acid–Base Buffers in Living Blood","hi":"३. रक्त का अम्ल-क्षार बफर संतुलन"},"body":{"en":"Carbonic acid–bicarbonate equilibria hold human blood strictly between pH 7.35 and 7.45—just a 0.4 shift disables critical metabolic enzymes.","hi":"कार्बोनिक अम्ल-बाइकार्बोनेट बफर मानव रक्त का pH ७.३५–७.४५ के बीच अत्यंत सूक्ष्म सीमा में स्थिर रखता है।"}},{"title":{"en":"4. Redox Electron Chains & Batteries","hi":"४. रेडॉक्स श्रृंखला व ऊर्जा संचयन"},"body":{"en":"Every combustion fire, fuel cell, lithium-ion battery, and mitochondrial respiration cascade runs by ferrying electrons downhill from electron donors to acceptors.","hi":"अग्नि, लिथियम बैटरी और कोशिकीय श्वसन सभी इलेक्ट्रॉनों के प्रवाहित स्थानांतरण (Redox) से ऊर्जा उत्पन्न करते हैं।"}}]},"master":{"monograph":{"en":"At graduate depth, ball-and-stick drawings dissolve into delocalized probability clouds. Molecular Orbital Theory shows bonding happens when atomic wavefunctions overlap constructively in phase, lowering kinetic confinement energy; antibonding orbitals cancel in phase with a nodal plane between nuclei. Woodward and Hoffmann demonstrated that orbital phase symmetry alone predicts whether pericyclic rings snap open or close under heat versus ultraviolet light.\n\nStereochemistry adds a profound spatial truth: biological receptors are chiral hands, so one drug enantiomer can save a life while its exact mirror twin binds an off-target channel with dangerous toxicity.","hi":"स्नातकोत्तर स्तर पर लकड़ी-गेंद के मॉडल विस्थानीकृत इलेक्ट्रॉन बादलों में बदल जाते हैं। आणविक कक्षक सिद्धांत दर्शाता है कि जब तरंग-फलन समान कला में अतिव्यापित होते हैं तो आबंधन बनता है और ऊर्जा घटती है।\n\nत्रिविम रसायन (Stereochemistry) दिखाता है कि जैविक ग्राही काइरल हैं—अतः किसी औषधि का एक दर्पण-रूप जीवन बचा सकता है जबकि उसका दूसरा रूप हानिकारक सिद्ध हो सकता है।"},"extraPillars":[{"title":{"en":"3. Marcus Electron Transfer Theory","hi":"३. मार्कस इलेक्ट्रॉन स्थानांतरण सिद्धांत"},"body":{"en":"Rudolph Marcus proved reaction speed can paradoxically slow down in the 'inverted region' when driving force grows too massive relative to solvent reorganization energy.","hi":"अति-उच्च ऊर्जा अंतर होने पर भी मार्कस के 'उल्टे क्षेत्र' में इलेक्ट्रॉन स्थानांतरण की गति आश्चर्यजनक रूप से धीमी पड़ सकती है।"}},{"title":{"en":"4. Supramolecular Self-Assembly","hi":"४. सुप्रामॉलिक्यूलर स्व-संयोजन"},"body":{"en":"Weak non-covalent forces (π–π stacking, H-bonds, hydrophobic collapse) guide molecules to assemble spontaneously into lipid membranes, capsids, and synthetic nanomachines.","hi":"दुर्बल गैर-सहसंयोजक बल अणुओं को स्वतः झिल्लियों और आणविक संरचनाओं में संयोजित होने के लिए प्रेरित करते हैं।"}}]},"phd":{"monograph":{"en":"Exact multi-electron wavefunctions become astronomically expensive past a few dozen electrons, making Density Functional Theory (DFT) the indispensable workhorse of modern computational chemistry and materials science. By mapping ground-state properties directly onto three-dimensional electron density ρ(r), chemists screen thousands of nitrogen-fixation catalysts, solid-state battery electrolytes, and MOF sorbents before touching a flask.\n\nMeanwhile, ultrafast attosecond and femtosecond pump-probe spectroscopy now captures real-time electronic coherence migrating across chemical bonds as molecules cross conical intersections—witnessing the quantum birth and death of bonds directly.","hi":"कुछ दर्जन इलेक्ट्रॉनों के बाद सटीक तरंग-फलन गणना असंभव हो जाती है; अतः घनत्व कार्यात्मक सिद्धांत (DFT) आधुनिक रसायन का मुख्य स्तंभ है। यह संपूर्ण ऊर्जा को ३D इलेक्ट्रॉन घनत्व ρ(r) से जोड़कर नए उत्प्रेरकों और बैटरी पदार्थों की खोज संभव बनाता है।\n\nफेम्टोसेकंड लेज़र स्पेक्ट्रोस्कोपी अब रासायनिक बंधों के बनने और टूटने की वास्तविक समय गति को प्रत्यक्ष रिकॉर्ड करती है।"},"extraPillars":[{"title":{"en":"3. Soai Autocatalytic Symmetry Breaking","hi":"३. सोआई स्व-उत्प्रेरक सममिति भंग"},"body":{"en":"The Soai reaction amplifies a microscopic 0.00005% enantiomeric imbalance to >99.5% homochiral purity through nonlinear positive feedback—a leading chemical blueprint for prebiotic homochirality.","hi":"सोआई अभिक्रिया सूक्ष्मतम काइरल असंतुलन को गैर-रैखिक स्व-उत्प्रेरण द्वारा ९९.५% शुद्धता तक बढ़ा देती है।"}},{"title":{"en":"4. Non-Covalent Dispersion & Solvent Quantum Effects","hi":"४. परिक्षेपण बल व विलायक क्वांटम प्रभाव"},"body":{"en":"Accurate DFT prediction of soft pharmaceuticals and enzymes demands explicit dispersion corrections and nuclear quantum tunneling treatment for proton transfers.","hi":"जैव-अणुओं और एंजाइमों के सटीक मॉडल हेतु प्रोटॉन टनलिंग और परिक्षेपण संशोधन अनिवार्य होते हैं।"}}]}}},"biology":{"lexicon":[{"term":"Chemiosmosis (रसायन-परासरण)","def":{"en":"Peter Mitchell's discovery that cells harness transmembrane proton (H⁺) gradients to mechanically spin ATP synthase.","hi":"पीटर मिशेल की खोज कि कोशिकाएँ झिल्ली के पार प्रोटॉन (H⁺) प्रवणता से ATP सिन्थेज़ टरबाइन चलाती हैं।"}},{"term":"Epigenetics (एपिजेनेटिक्स)","def":{"en":"Heritable or durable shifts in gene expression (methylation, histone tags) that alter cell identity without changing DNA base sequence.","hi":"DNA क्रम बदले बिना मिथाइलेशन और हिस्टोन संशोधनों द्वारा जीन अभिव्यक्ति का नियंत्रण।"}},{"term":"LLPS (द्रव-चरण पृथक्करण)","def":{"en":"Self-organization of disordered proteins and RNA into dynamic membraneless droplets concentrating reactions inside living cells.","hi":"असंरचित प्रोटीन व RNA का बिना झिल्ली वाली गतिशील बूंदों के रूप में कोशिका के भीतर संघनन।"}},{"term":"LUCA","def":{"en":"Last Universal Common Ancestor (~4.2 Gya): shared root from which bacteria, archaea, and all complex eukaryotic life diverged.","hi":"अंतिम सार्वभौमिक पूर्वज (~४.२ अरब वर्ष पूर्व) जिससे पृथ्वी का समस्त जीवन विकसित हुआ।"}}],"sources":["Peter Mitchell — Chemiosmotic Coupling (1961)","W. D. Hamilton — The Genetical Evolution of Social Behaviour (1964)","Nick Lane — The Vital Question (2015)","Conrad Waddington — The Epigenetic Landscape (1957)"],"frontier":{"en":"The Abiogenesis Threshold: How exactly did inorganic alkaline hydrothermal mineral pores transition across the threshold into self-maintaining, error-correcting, genetically coded life capable of Darwinian open-ended evolution?","hi":"जीवन-उत्पत्ति की सीमा: गहरे समुद्र के अकार्बनिक तापीय छिद्रों से स्व-संरक्षक, त्रुटि-सुधारक और आनुवंशिक कोड युक्त सजीव कोशिका की छलांग ठीक किस भौतिक चरण में घटी?"},"levels":{"student":{"monograph":{"en":"Every living cell is a breathtaking microscopic metropolis operating far from equilibrium. Stretched inside each microscopic nucleus sits nearly two meters of tightly wound DNA encoding thousands of protein recipes. Ribosomes read messenger RNA copies at ~20 amino acids per second, folding linear strings into precision molecular hinges, pumps, filaments, and optical sensors.\n\nCrucially, evolution works as an unguided tinkerer rather than an engineer drawing fresh blueprints. It modifies existing structures—turning fish gill arches into mammal jawbones, light-sensitive skin patches into lens-focusing eyes, and engulfed free-living bacteria into the mitochondria powering every thought inside your brain.","hi":"प्रत्येक जीवित कोशिका एक सूक्ष्म महानगर है। एक नन्हे केंद्रक के भीतर लगभग दो मीटर लंबा DNA सघन रूप से लिपटा रहता है। राइबोसोम mRNA को पढ़कर प्रति सेकंड लगभग २० अमीनो अम्ल जोड़ते हुए प्रोटीन मशीनें निर्मित करते हैं।\n\nविकासवाद किसी नए ब्लूप्रिंट के बजाय पुरानी संरचनाओं को रूपांतरित करता है—मछली के गलफड़ों से जबड़े की हड्डी, प्रकाश-संवेदी त्वचा से जटिल आँखें, और आदिम बैक्टीरिया से आपके मस्तिष्क को ऊर्जा देने वाले माइटोकॉन्ड्रिया बने।"},"extraPillars":[{"title":{"en":"3. Homeostasis & Negative Feedback","hi":"३. समस्थिति व नकारात्मक फीडबैक"},"body":{"en":"Temperature, glucose, pH, and blood osmolarity stay inside narrow life-compatible bands through layered hormonal and neural feedback loops.","hi":"तापमान, शर्करा और pH हार्मोनल व तंत्रिका फीडबैक चक्रों द्वारा जीवन-अनुकूल सीमा में स्थिर रखे जाते हैं।"}},{"title":{"en":"4. Symbiosis & Microbiome Partnership","hi":"४. सहजीवन व सूक्ष्मजीव तंत्र"},"body":{"en":"Humans are holobionts: trillions of gut microbes synthesize vitamins, train immune tolerance, and emit neurotransmitters communicating upward along the vagus nerve.","hi":"मानव शरीर अकेला नहीं, बल्कि अरबों लाभकारी आंत सूक्ष्मजीवों का सहजीवी तंत्र है जो प्रतिरक्षा और मस्तिष्क रसायन को प्रभावित करता है।"}}]},"master":{"monograph":{"en":"Genetics explains the parts list; epigenetics and systems biology explain the symphony. Every neuron and skin cell carries nearly identical DNA, yet transcription-factor networks and 3D chromatin loops lock them into completely different attractor fates across Waddington's epigenetic landscape.\n\nAt the evolutionary level, cooperation emerges mathematically—not by wishful sentiment. Kin selection (Hamilton's rule), direct/indirect reciprocity, and multi-level selection stabilize altruism whenever shared genetic interest or repeated reputation outweighs short-term defection.","hi":"आनुवंशिकी केवल घटकों की सूची है; एपिजेनेटिक्स और प्रणाली-जीवविज्ञान उसका संगीत रचते हैं। न्यूरॉन और त्वचा कोशिका में लगभग समान DNA होता है, पर 3D क्रोमैटिन संरचना और नियामक नेटवर्क उन्हें भिन्न रूप देते हैं।\n\nविकासवाद में सहयोग भी गणितीय नियमों (हैमिल्टन नियम, पारस्परिकता) से उभरता है, जब दीर्घकालिक साझा लाभ तात्कालिक स्वार्थ से अधिक हो।"},"extraPillars":[{"title":{"en":"3. Gene Regulatory Networks & Morphogens","hi":"३. जीन नेटवर्क व आकृति-निर्माण"},"body":{"en":"Turing reaction-diffusion gradients and Hox gene cascades transform a single spherical fertilized egg into bilaterally symmetric limbs, eyes, and cortical layers.","hi":"ट्यूरिंग अभिक्रिया-प्रसरण प्रवणता और हॉक्स जीन एक गोल निषेचित अंडे को हाथ, आँख और मस्तिष्क की जटिल संरचना में ढाल देते हैं।"}},{"title":{"en":"4. CRISPR Adaptive Bacterial Immunity","hi":"४. CRISPR जीवाणु प्रतिरक्षा स्मृति"},"body":{"en":"Long before biotech editing, bacteria recorded fragments of invading viral DNA inside CRISPR loci—passing targeted genetic defense memories directly to offspring.","hi":"बायोटेक से करोड़ों वर्ष पहले बैक्टीरिया हमलावर वायरसों के DNA अंश अपने CRISPR खंडों में सुरक्षित रखकर अगली पीढ़ी को देते थे।"}}]},"phd":{"monograph":{"en":"Contemporary biophysics views living matter through two radical lenses: bioenergetics and soft condensed matter. Rather than viewing DNA as the lone prime mover, Lane and Martin demonstrate that natural proton-motive pH gradients across iron-sulfur chimneys could power carbon fixation prior to true enzymes—making transmembrane energy flow foundational to life's origin.\n\nInside eukaryotic cells, liquid–liquid phase separation (LLPS) dynamically builds membraneless organelles (nucleoli, stress granules, signaling hubs) that assemble and dissolve in seconds via multivalent weak interactions—while whole-brain connectomics and multi-electrode recordings trace how billions of biophysical Hodgkin-Huxley spikes condense into perception and agency.","hi":"आधुनिक जैव-भौतिकी जीवन को ऊर्जा-प्रवाह और कोमल संघनित पदार्थ के चश्मे से देखती है। तापीय झरनों के प्राकृतिक pH-अंतर ने संभवतः एंजाइमों से पहले ही कार्बन स्थिरीकरण को ऊर्जा दी थी।\n\nकोशिका के भीतर द्रव-चरण पृथक्करण (LLPS) सेकंडों में बिना झिल्ली वाले गतिशील अंगक बनाता है, और कनेक्टोमिक्स अध्ययन दर्शाते हैं कि अरबों विद्युत आवेग कैसे अनुभूति और निर्णय में संगठित होते हैं।"},"extraPillars":[{"title":{"en":"3. Bioelectric Patterning & Regeneration","hi":"३. जैव-विद्युत मानचित्र व पुनर्जनन"},"body":{"en":"Ion-channel voltage gradients across non-neural tissues encode global anatomical target states, enabling remarkable regeneration experiments in planaria and amphibians.","hi":"ऊतकों के बीच वोल्टेज प्रवणता शरीर के अंगों का लक्ष्य-आकार संजोती है, जो पुनर्जनन में केंद्रीय भूमिका निभाती है।"}},{"title":{"en":"4. Error-Catastrophe & Eigen's Quasispecies","hi":"४. आइगेन का त्रुटि-विपदा नियम"},"body":{"en":"Manfred Eigen proved genome length cannot exceed the inverse mutation rate without collapsing into noise—explaining why proofreading enzymes and sexual recombination evolved.","hi":"उत्परिवर्तन दर की सीमा से लंबा जीनोम त्रुटि-विपदा में ढह जाता है; इसी कारण प्रूफरीडिंग एंजाइमों का विकास हुआ।"}}]}}},"universe":{"lexicon":[{"term":"Inflation (कॉस्मिक स्फीति)","def":{"en":"Exponential expansion ~10⁻³⁶ to 10⁻³² s after the Big Bang that flattened spatial curvature and stretched quantum ripples into galaxy seeds.","hi":"बिग बैंग के तुरंत बाद १०⁻³⁶ से १०⁻³² सेकंड में हुई घातीय स्फीति जिसने ब्रह्माण्ड को समतल कर आकाशगंगाओं के बीज बोए।"}},{"term":"Page Curve (पेज वक्र)","def":{"en":"Unitary entropy curve predicting radiation entropy from an evaporating black hole must eventually bend downward back toward zero.","hi":"एकात्मक एन्ट्रॉपी वक्र जो बताता है कि वाष्पित होते ब्लैक होल के विकिरण की एन्ट्रॉपी एक समय बाद पुनः शून्य की ओर घटनी चाहिए।"}},{"term":"Kalpa (कल्प)","def":{"en":"Classical Indian cosmic timescale of 4.32 billion years (1,000 Mahāyugas)—remarkably close in order of magnitude to Earth's radiometric age (4.54B yrs).","hi":"प्राचीन भारतीय ब्रह्माण्डीय काल-इकाई (४.३२ अरब वर्ष, १००० महायुग)—जो पृथ्वी की आयु (४.५४ अरब वर्ष) की कोटि के अत्यंत निकट है।"}},{"term":"CMB (ब्रह्माण्डीय सूक्ष्मतरंग पृष्ठभूमि)","def":{"en":"Thermal relic glow released 380,000 years post-Big Bang when neutral hydrogen formed and the universe turned transparent.","hi":"बिग बैंग के ३.८ लाख वर्ष बाद मुक्त हुआ प्राचीनतम प्रकाश जब हाइड्रोजन परमाणु बनकर ब्रह्माण्ड पारदर्शी हुआ।"}}],"sources":["Georges Lemaître & Edwin Hubble — Expanding Universe (1927–1929)","Alan Guth & Andrei Linde — Cosmic Inflation","Stephen Hawking — Black Hole Explosions (Nature, 1974)","Roger Penrose — Cycles of Time / Conformal Cyclic Cosmology","Planck Collaboration — Cosmological Parameters"],"frontier":{"en":"The Hubble Tension & Cosmological Constant Crisis: Measurements of today's expansion rate H₀ from early-universe CMB physics (~67.4 km/s/Mpc) disagree at >5σ with local distance-ladder supernova/JWST data (~73 km/s/Mpc), while naive QFT vacuum energy overshoots dark energy by 10¹²⁰.","hi":"हबल तनाव व १०¹²⁰ निर्वात संकट: CMB से मापी गई विस्तार दर (~६७.४) और स्थानीय सुपरनोवा/JWST माप (~७३ km/s/Mpc) में ५σ से अधिक अंतर है, और QFT की शून्य-बिंदु ऊर्जा प्रेक्षित डार्क एनर्जी से १०¹²⁰ गुना बड़ी आती है।"},"levels":{"student":{"monograph":{"en":"Looking deep into the night sky is literally looking backward through time. Light from our Sun left eight minutes ago; Andromeda's faint spiral glow departed 2.5 million years ago; and the Cosmic Microwave Background reaches us from an infant universe just 380,000 years old.\n\nEverything familiar—mountains, oceans, oxygen in your lungs, calcium in your teeth—represents barely five percent of the universe's cosmic inventory. Nearly six times more mass hides as invisible Dark Matter holding galaxies together, while a mysterious smooth Dark Energy accelerates the stretching of space itself across billions of light-years.","hi":"रात्रि के आकाश में दूर देखना वास्तव में समय में पीछे झाँकना है। सूर्य का प्रकाश ८ मिनट पुराना है; एंड्रोमेडा आकाशगंगा का प्रकाश २५ लाख वर्ष पहले चला था; और CMB हमें केवल ३.८ लाख वर्ष पुराने शिशु ब्रह्माण्ड की झलक देता है।\n\nहमारे आसपास के समस्त दृश्य परमाणु पूरे ब्रह्माण्ड का मात्र ~५% हैं। इससे लगभग पाँच गुना अधिक द्रव्यमान अदृश्य डार्क मैटर में छिपा है, और ~६८% रहस्यमय डार्क एनर्जी आकाश के विस्तार को तेज़ कर रही है।"},"extraPillars":[{"title":{"en":"3. Event Horizons & Escape Velocity","hi":"३. घटना क्षितिज व पलायन वेग"},"body":{"en":"When sufficient mass compresses inside its Schwarzschild radius R_s = 2GM/c², even light cannot escape outward—carving a causal one-way membrane in spacetime.","hi":"जब पर्याप्त द्रव्यमान श्वार्जचाइल्ड त्रिज्या R_s = 2GM/c² में सिमट जाता है, तो प्रकाश भी बाहर नहीं निकल पाता।"}},{"title":{"en":"4. Cosmic Web & Supercluster Voids","hi":"४. ब्रह्माण्डीय जाल व महा-रिक्तियाँ"},"body":{"en":"At hundred-million-light-year scales, galaxies trace glowing filaments framing vast near-empty cosmic voids—resembling a colossal 3D foam sculpted by gravity and dark energy.","hi":"करोड़ों प्रकाश-वर्ष के पैमाने पर आकाशगंगाएँ विशाल रिक्तियों के चारों ओर तंतुओं का अद्भुत त्रि-आयामी जाल रचती हैं।"}}]},"master":{"monograph":{"en":"Applying Einstein's Field Equations under large-scale homogeneity and isotropy produces the Friedmann equations governing cosmic scale factor a(t). Matter dilutes as a⁻³, radiation loses extra energy via redshift (a⁻⁴), while dark energy remains nearly constant—driving our current transition into runaway exponential acceleration.\n\nCosmic Inflation turns microphysics into astronomy: quantum fluctuations inside the inflaton field get stretched across macroscopic scales faster than light-horizon expansion, seeding tiny density contrasts (ΔT/T ~ 10⁻⁵) engraved in the CMB acoustic peaks and eventually blossoming into galaxies, stars, and observers.","hi":"व्यापक एकरूपता के अंतर्गत आइंस्टीन समीकरण फ्रीडमैन समीकरण देते हैं जो ब्रह्माण्डीय पैमाना कारक a(t) को नियंत्रित करते हैं। पदार्थ a⁻³ से घटता है, विकिरण रेडशिफ्ट से a⁻⁴ की दर से ठंडा होता है, जबकि डार्क एनर्जी स्थिर रहकर विस्तार को त्वरित करती है।\n\nकॉस्मिक स्फीति सूक्ष्म क्वांटम उतार-चढ़ाव को विशाल पैमाने पर खींचकर CMB के सूक्ष्म तापमान अंतर (१०⁻⁵) और अंततः समस्त आकाशगंगाओं के बीज बना देती है।"},"extraPillars":[{"title":{"en":"3. Baryon Acoustic Oscillations (Cosmic Ruler)","hi":"३. बैरियोन ध्वनिक दोलन (ब्रह्माण्डीय मापक)"},"body":{"en":"Sound waves frozen in the hot plasma at recombination stamped a crisp ~490-million-light-year standard ruler into galaxy clustering—measuring dark energy evolution precisely.","hi":"आरंभिक प्लाज़्मा में जमी ध्वनि तरंगों ने आकाशगंगाओं के वितरण में ~४९ करोड़ प्रकाश-वर्ष का सटीक मानक मापक अंकित किया है।"}},{"title":{"en":"4. Black Hole No-Hair & Merger Chirps","hi":"४. नो-हेयर प्रमेय व विलय ध्वनि"},"body":{"en":"Stationary classical black holes retain only three external numbers: mass, spin, and charge. When binaries spiral together, they ring down like spacetime bells emitting characteristic gravitational chirps.","hi":"शास्त्रीय ब्लैक होल केवल तीन गुण रखते हैं: द्रव्यमान, स्पिन और आवेश; विलय के समय वे गुरुत्वीय तरंगों की विशिष्ट गूँज छोड़ते हैं।"}}]},"phd":{"monograph":{"en":"Two profound questions dominate frontier cosmology. First, the Black Hole Information Paradox pits Einstein's smooth equivalence principle directly against quantum unitarity. Breakthrough replica-wormhole derivations of the Quantum Extremal Surface ('Island Formula') now recover the unitary Page curve for evaporating black holes—showing late Hawking radiation becomes entangled with the deep interior.\n\nSecond, cosmic origin debates remain wide open: did time begin at a singular boundary, emerge from a Loop Quantum Gravity bounce, recycle through Penrose's Conformal Cyclic Cosmology aeons, or sit inside an eternal inflating multiverse landscape? Fascinatingly, India's classical Purāṇic and Sūryasiddhānta cosmology already habituated human imagination to gigayear cyclic timescales (Kalpa, Brahmāṇḍa) long before Western chronology expanded beyond millennia.","hi":"शीर्ष कॉस्मोलॉजी में दो प्रश्न केंद्र में हैं। पहला, ब्लैक होल सूचना विरोधाभास: क्वांटम एक्सट्रीमल आइलैंड सूत्र अब वाष्पित होते ब्लैक होल के लिए एकात्मक पेज वक्र को पुनर्प्राप्त करता है—जिसका अर्थ है कि अंतिम विकिरण गहराई से आंतरिक क्षेत्र से उलझा होता है।\n\nदूसरा, समय की उत्पत्ति: क्या ब्रह्माण्ड किसी एकल बिंदु से शुरू हुआ, क्वांटम उछाल (Bounce) से, या पेनरोज़ के चक्रीय युगों से? उल्लेखनीय है कि भारतीय पुराण और सूर्यसिद्धान्त पहले ही मानव कल्पना को अरबों वर्षों के चक्रीय कल्प-काल का अभ्यस्त कर चुके थे।"},"extraPillars":[{"title":{"en":"3. Swampland Conjectures & Dark Energy Drift","hi":"३. स्वैम्पलैंड अनुमान व डार्क एनर्जी परिवर्तन"},"body":{"en":"Recent string-inspired conjectures and tentative DESI galaxy-survey hints raise the possibility that dark energy equation of state w(z) might evolve slowly rather than remaining a rigid constant Λ.","hi":"हाल के DESI सर्वेक्षण संकेत देते हैं कि डार्क एनर्जी का स्थिरांक Λ पूर्णतः स्थिर न होकर समय के साथ धीरे-धीरे बदल सकता है।"}},{"title":{"en":"4. Primordial Gravitational Waves (B-Modes)","hi":"४. आदिम गुरुत्वीय तरंगें (B-मोड)"},"body":{"en":"Detecting faint curl-like B-mode polarization in the CMB would directly confirm quantum gravity tensor fluctuations born at 10¹⁶ GeV during inflation's earliest instant.","hi":"CMB में सूक्ष्म B-मोड ध्रुवीकरण मिलना १०¹⁶ GeV ऊर्जा पर घटित स्फीति की क्वांटम गुरुत्वीय तरंगों का प्रत्यक्ष प्रमाण होगा।"}}]}}},"khagolshastra":{"lexicon":[{"term":"Ayanāṃśa (अयनांश)","def":{"en":"Angular separation between Sayana (tropical, vernal equinox zero) and Nirayana (sidereal fixed-star zero) ecliptic longitudes shifting ~50.29\"/year.","hi":"सायन (वसंत संपात) और निरयण (स्थिर तारा चित्रा १८०°) क्रांतिवृत्त देशांतरों के बीच का कोणीय अंतर जो प्रतिवर्ष ~५०.२९\" खिसकता है।"}},{"term":"Nakṣatra (नक्षत्र)","def":{"en":"One of 27 equal lunar mansions of 13°20' (800 arcminutes) dividing the 360° ecliptic circle.","hi":"३६०° क्रांतिवृत्त को २७ समान भागों (प्रत्येक १३°२०') में बाँटने वाली खगोलीय प्रणाली।"}},{"term":"Lambana & Nati (लंबन व नति)","def":{"en":"Longitudinal and latitudinal spherical parallax corrections required to compute exact local solar eclipse visibility.","hi":"सूर्य ग्रहण की स्थानीय सटीक दृश्यता ज्ञात करने हेतु देशांतर व अक्षांश लंबन संशोधन।"}},{"term":"Gola-Yantra (गोल यंत्र)","def":{"en":"Armillary sphere combining nested horizon, meridian, equatorial, and ecliptic rings used by Āryabhaṭa and Bhāskara II.","hi":"क्षितिज, विषुवत, याम्योत्तर और क्रांतिवृत्त वलयों को मिलाकर बना खगोलीय प्रेक्षण यंत्र।"}}],"sources":["Āryabhaṭa I — Āryabhaṭīya, Golapāda (499 CE)","Varāhamihira — Pañcasiddhāntikā (c. 505 CE)","Nīlakaṇṭha Somayājī — Tantrasaṅgraha (1500 CE)","Parameśvara — Dṛggaṇita (1431 CE)","Sawai Jai Singh II — Zij-i-Muhammad Shahi & Jantar Mantar"],"frontier":{"en":"Trepidation vs. Full Precession & Observational Accuracy: Historians of astronomy debate how classical Siddhāntas arrived at differing Ayanāṃśa rates—comparing oscillatory trepidation (±27°) models against secular continuous precession and tracing how Parameśvara's 55-year coastal eclipse log corrected tabular drift.","hi":"दोलन (Trepidation) बनाम पूर्ण अयन-गति: खगोल इतिहासकार शोध कर रहे हैं कि विभिन्न सिद्धान्त ग्रंथों ने अलग अयनांश दरें कैसे निर्धारित कीं, और परमेश्वर के ५५ वर्षों के प्रत्यक्ष ग्रहण-प्रेक्षणों ने सारणीगत त्रुटियों को कैसे सुधारा।"},"levels":{"student":{"monograph":{"en":"Classical Khagolshastra should never be confused with fatalistic fortune-telling. Its name literally translates to 'the science of the celestial sphere' (kha = sky, gola = sphere). Ancient Indian astronomers observed sunrise shadows, lunar phases, and occultations night after night—mapping the Moon's monthly circuit into 27 precise Nakṣatras and marking Earth's daily spin centuries before European heliocentrism.\n\nIn the Golapāda of Āryabhaṭīya (499 CE), Āryabhaṭa compares Earth's rotation to riding a moving boat: stationary trees along the riverbank appear to slide backward simply because the observer glides forward. Eclipses were likewise explained cleanly through cast conical shadows and intersecting lunar orbital nodes (Rāhu–Ketu).","hi":"शास्त्रीय खगोलशास्त्र को भाग्यफल वाली अंध-परंपरा से नहीं जोड़ना चाहिए। इसका शाब्दिक अर्थ ही 'आकाश-गोल का विज्ञान' है। प्राचीन भारतीय खगोलविदों ने प्रतिदिन सूर्योदय की छाया, चंद्रकला और ग्रह-युति का प्रेक्षण कर चंद्रपथ को २७ नक्षत्रों में विभाजित किया।\n\n४९९ ई. में आर्यभट ने नाव के उदाहरण से सिद्ध किया कि तारे स्थिर हैं और पृथ्वी के घूमने से आकाश पश्चिम जाता दिखता है। उन्होंने ग्रहण को राक्षस के बजाय पृथ्वी व चंद्रमा की शंक्वाकार छाया और कक्षीय पात (राहु-केतु) के शुद्ध ज्यामितीय मिलन से समझाया।"},"extraPillars":[{"title":{"en":"3. Prime Meridian at Ujjayinī","hi":"३. उज्जैन की प्राचीन मध्य-रेखा"},"body":{"en":"Classical Indian astronomy anchored global longitude (0°) through Ujjain (Avantī), calculating local sunrise offsets (Deśāntara) across cities from Laṅkā to Kurukṣetra.","hi":"प्राचीन भारतीय खगोलशास्त्र ने ०° देशांतर रेखा उज्जैन से मानी थी और वहाँ से अन्य नगरों का स्थानीय सूर्योदय अंतर निकाला जाता था।"}},{"title":{"en":"4. Gnomon (Śaṅku) Latitude & Equinox","hi":"४. शंकु यंत्र से अक्षांश व संपात माप"},"body":{"en":"A simple vertical peg (Śaṅku) casting a noon shadow on equinoctial day instantly yielded local latitude φ via tan(φ) = Shadow / Height—zero telescope required.","hi":"विषुव दिवस पर एक सीधे शंकु की मध्याह्न छाया की लंबाई से tan(φ) = छाया / ऊँचाई द्वारा किसी भी स्थान का सटीक अक्षांश मिल जाता था।"}}]},"master":{"monograph":{"en":"Classical sky computation transforms seamlessly across three spherical coordinate frames: Horizon (altitude/azimuth), Equatorial (declination Krānti & hour angle), and Ecliptic (longitude & latitude Vikṣepa). The pivotal distinction between Sayana (anchored to the moving Vernal Equinox) and Nirayana (anchored to fixed sidereal star Spica/Citrā) mirrors modern astronomical calibration.\n\nStone observatories like Jaipur's Jantar Mantar turned spherical trigonometry into monumental architecture. The 27-meter Samrat Yantra is an equinoctial sundial tilted precisely to Jaipur's latitude (26.9°N), whose marble quadrant reads true local solar time down to ~2-second resolution—demonstrating empirical verification paired with formal geometry.","hi":"शास्त्रीय खगोल गणना तीन गोलीय निर्देशांक तंत्रों—क्षितिज, विषुवत (क्रांति) और क्रांतिवृत्त (विक्षेप)—के बीच त्रिकोणमितीय रूपांतरण करती है। सायन और निरयण तंत्रों का भेद आधुनिक तारकीय खगोल-मापन के समतुल्य है।\n\nजयपुर के जंतर मंतर ने गोलीय त्रिकोणमिति को विशाल प्रस्तर स्थापत्य में बदल दिया—२७ मीटर ऊँचा सम्राट यंत्र ध्रुवीय अक्ष के समानांतर झुककर ~२ सेकंड तक शुद्ध स्थानीय सौर समय मापता है।"},"extraPillars":[{"title":{"en":"3. Heliacal Rising & Conjunction (Udayāsta)","hi":"३. ग्रहों का उदयास्त व दृश्यता कोण"},"body":{"en":"Astronomers calculated the exact critical angular separation (Kālāṁśa) beneath sunrise glare when Mercury, Venus, or Jupiter first becomes visible to naked eye.","hi":"सूर्योदय की चमक के पास कोई ग्रह किस न्यूनतम कोणीय दूरी (कालांश) पर पहली बार आँख से दिखाई देगा, इसकी सटीक गणना की जाती थी।"}},{"title":{"en":"4. Jai Prakāśa Yantra Sky Map","hi":"४. जयप्रकाश यंत्र: खोखला आकाश मानचित्र"},"body":{"en":"Two complementary marble hemispheres sunken into the earth project a suspended ring shadow directly onto engraved horizon and ecliptic coordinates inside the bowl.","hi":"धरती में बने दो संगमरमर अर्धगोलों में लटके छल्ले की छाया सीधे उत्कीर्ण आकाशीय निर्देशांकों पर पड़कर ग्रह-स्थिति दर्शाती है।"}}]},"phd":{"monograph":{"en":"Medieval Kerala astronomy produced one of the sharpest structural revisions in pre-modern planetary science. Observing persistent latitude errors in inferior planets (Mercury and Venus), Nīlakaṇṭha Somayājī (Tantrasaṅgraha, 1500 CE) dismantled the classical Ptolemaic/old-Siddhāntic split and unified all five planets into Sun-centered orbits—while letting the Mean Sun orbit Earth (mathematically equivalent to Tycho Brahe's system, published a full century later).\n\nSimultaneously, Parameśvara's Dṛggaṇita (1431 CE) established an ethos of relentless empirical recalibration ('Dṛk-siddha' = agreeing with observed sky). Rather than blindly copying millennium-old constants, he logged solar and lunar eclipses for fifty-five years along the Malabar coast, adjusting mean motions and parallax vectors until theory matched horizon reality.","hi":"मध्यकालीन केरल खगोलशास्त्र ने आधुनिक-पूर्व ग्रह-विज्ञान में सबसे तीक्ष्ण सुधार किया। बुध व शुक्र के अक्षांश में त्रुटि देखकर नीलकंठ सोमयाजी ने १५०० ई. में 'तंत्रसंग्रह' में पाँचों ग्रहों को मध्य-सूर्य की परिक्रमा में एकीकृत कर दिया—जो टाइको ब्राहे के मॉडल से एक पूरी शताब्दी पूर्व था।\n\nपरमेश्वर के 'दृग्गणित' (१४३१ ई.) ने प्रत्यक्ष प्रेक्षण को सर्वोपरि ठहराया—उन्होंने ५५ वर्षों तक ग्रहणों का वास्तविक वेध कर सहस्राब्दी पुराने स्थिरांकों को पुनः संकलित किया।"},"extraPillars":[{"title":{"en":"3. Spherical Eclipse Contact Times (Sparśa & Mokṣa)","hi":"३. ग्रहण का स्पर्श व मोक्ष काल"},"body":{"en":"Using iterated fixed-point corrections (Asakṛt-karma), astronomers solved coupled longitude-parallax equations to predict exact minute-by-minute solar eclipse immersion and emersion.","hi":"पुनरावर्ती संशोधन (असकृत् कर्म) द्वारा लंबन और देशांतर के युग्मित समीकरण हल कर ग्रहण के स्पर्श व मोक्ष का सटीक समय निकाला जाता था।"}},{"title":{"en":"4. Equation of Time & Orbital Eccentricity","hi":"४. उदयांतर व कक्षीय उत्केंद्रता"},"body":{"en":"Both solar eccentricity (Bhujaphala) and axial obliquity (Udayāntara) were combined cleanly to reconcile true apparent sundial time with uniform mean astronomical time.","hi":"सौर उत्केंद्रता (भुजफल) और अक्षीय झुकाव (उदयांतर) को मिलाकर प्रत्यक्ष धूपघड़ी समय और मध्य खगोलीय समय का समन्वय किया जाता था।"}}]}}},"siddhanta":{"lexicon":[{"term":"Jya / Koṭijyā (ज्या / कोटिज्या)","def":{"en":"Half-chord sine and cosine values tabulated by Āryabhaṭa using base radius R = 3438 arcminutes.","hi":"आर्यभट द्वारा R = 3438 कला त्रिज्या पर निर्मित अर्ध-जीवा (Sine) व कोटिज्या (Cosine) तालिका।"}},{"term":"Cakravāla (चक्रवाल विधि)","def":{"en":"Cyclic integer solver invented by Jayadeva & Bhāskara II finding minimal solutions to Pell's equation x² − Ny² = 1.","hi":"जयदेव व भास्कराचार्य द्वितीय की चक्रीय विधि जो x² − Ny² = 1 का न्यूनतम पूर्णांक हल खोजती है।"}},{"term":"Tatkālika Gati (तात्कालिक गति)","def":{"en":"Instantaneous planetary velocity defined via infinitesimal sine differential d(sin θ)/dθ = cos θ by Bhāskara II (1150 CE).","hi":"भास्कराचार्य द्वारा ११५० ई. में ज्या-अवकलन द्वारा परिभाषित क्षणिक ग्रह वेग।"}},{"term":"Kuṭṭaka (कुट्टक)","def":{"en":"Linear Diophantine solver ('pulverizer') analogous to the extended Euclidean algorithm used for planetary conjunction cycles.","hi":"ग्रह-युति चक्र निकालने हेतु विस्तारित यूक्लिडियन शेषफल पर आधारित कुट्टक एल्गोरिद्म।"}}],"sources":["Sūryasiddhānta (c. 4th–5th c. CE)","Brahmagupta — Brāhmasphuṭasiddhānta (628 CE)","Bhāskara II — Siddhānta Śiromaṇi, Grahagaṇita & Golādhyāya (1150 CE)","Jayadeva — Cakravāla Method (c. 11th c. CE)"],"frontier":{"en":"Algorithmic Origins & Transmission Pathways: Did early Kerala infinite-series proofs and Bhāskara II's differential astronomy evolve purely independently inside unbroken oral/palm-leaf lineages, and why did the pulsating Manda epicycle match Keplerian angular speed so astonishingly well without explicitly naming ellipses?","hi":"गणितीय उद्भव व संचरण प्रश्न: भास्कराचार्य का अवकलन और केरल की अनंत श्रेणियाँ किन ताड़पत्र परंपराओं में विकसित हुईं, और बिना दीर्घवृत्त का नाम लिए ही स्पंदनशील मंद-अधिचक्र ने केप्लर के कोणीय वेग का इतना सटीक मिलान कैसे प्राप्त किया?"},"levels":{"student":{"monograph":{"en":"In Sanskrit scholarly vocabulary, 'Siddhānta' means a settled, rigorously proven conclusion. A classical Siddhānta treatise is an astonishing all-in-one algorithmic textbook: starting from cosmic epochs (Mahāyuga), it computes continuous day counts (Ahargaṇa), planetary longitudes, eclipses, lunar phases, and Earth's circumference entirely by hand using algebra and trigonometry.\n\nIts breakthroughs transformed the entire planet. Brahmagupta (628 CE) laid down explicit rules for Zero and negative numbers ('fortune' and 'debt'); Āryabhaṭa replaced awkward Greek full-chords with our modern Sine half-chord (Ardha-jyā → Arabic jiba → Latin sinus); and place-value decimal arithmetic unlocked modern science and computing.","hi":"संस्कृत में 'सिद्धान्त' का अर्थ प्रमाणित व स्थापित निष्कर्ष है। प्राचीन सिद्धान्त ग्रंथ एक पूर्ण एल्गोरिद्म पुस्तिका होते थे जो महायुग से प्रारंभ कर अहर्गण (सतत दिन-गणना), ग्रह-देशांतर, ग्रहण और पृथ्वी की परिधि की सटीक गणना करते थे।\n\nइनकी उपलब्धियों ने संपूर्ण विश्व को बदला: ब्रह्मगुप्त (६२८ ई.) ने शून्य व ऋणात्मक संख्याओं के नियम दिए, आर्यभट ने आधुनिक 'साइन' (अर्ध-ज्या) तालिका रची, और दशमलव स्थानीय मान पद्धति ने आधुनिक विज्ञान का द्वार खोला।"},"extraPillars":[{"title":{"en":"3. Kaṭapayādi Numerical Encoding","hi":"३. कटपयादि संख्या-कूटलेखन"},"body":{"en":"To protect long astronomical constants against memory errors, Siddhānta verses encoded multi-digit numbers as poetic Sanskrit consonants—turning π and sine tables into memorable hymns.","hi":"लंबे खगोलीय स्थिरांकों को त्रुटिरहित याद रखने हेतु कटपयादि पद्धति से अंकों को संस्कृत व्यंजनों और श्लोकों में पिरोया जाता था।"}},{"title":{"en":"4. Decimal Place Value & Śūnya","hi":"४. दशमलव स्थानीय मान व शून्य"},"body":{"en":"Treating empty positions with an active algebraic symbol (Śūnya) reduced complex multiplications from tedious abacus work to fast universal pen-and-paper algorithms.","hi":"रिक्त स्थान को सक्रिय बीजगणितीय चिह्न (शून्य) देने से जटिल गणनाएँ अत्यंत सरल और सार्वभौमिक बन गईं।"}}]},"master":{"monograph":{"en":"Two algorithmic gems elevate Siddhantic mathematics far beyond routine calendrics. In planetary theory, the two-step correction (Manda-saṃskāra + Śīghra-saṃskāra) separates elliptical speed variation from Earth's orbital perspective—and remarkably shrinks/expands the Manda epicycle circumference as a function of anomaly so its resulting path mirrors an ellipse.\n\nIn pure number theory, the Cakravāla ('cyclic') solver attacks Pell's equation x² − Ny² = 1. Using Brahmagupta's composition identity (Samāsa-bhāvanā), Bhāskara II solved N = 61 cleanly in just a few cycles—producing a ten-digit integer pair (x = 1,766,319,049; y = 226,153,980) five hundred years before European mathematicians rediscovered the case.","hi":"दो गणितीय रत्न सिद्धान्त ग्रंथों को साधारण पंचांग से बहुत ऊपर उठा देते हैं। ग्रह-गणना में मंद-संस्कार और शीघ्र-संस्कार द्वारा दीर्घवृत्ताकार गति अंतर और पृथ्वी के कक्षीय प्रभाव को अलग-अलग हल किया जाता था।\n\nसंख्या सिद्धांत में 'चक्रवाल विधि' ने x² − Ny² = 1 समीकरण को ब्रह्मगुप्त की भावना पहचान से हल किया—भास्कराचार्य ने N = 61 का दस-अंकीय हल यूरोपीय गणितज्ञों से पाँच सौ वर्ष पहले निकाल दिया था।"},"extraPillars":[{"title":{"en":"3. Brahmagupta's Cyclic Quadrilateral Theorem","hi":"३. ब्रह्मगुप्त का चक्रीय चतुर्भुज प्रमेय"},"body":{"en":"Generalizing Heron's triangle formula, Brahmagupta computed exact area √((s−a)(s−b)(s−c)(s−d)) and perpendicular diagonal properties of cyclic quadrilaterals.","hi":"हेरोन सूत्र का विस्तार कर ब्रह्मगुप्त ने चक्रीय चतुर्भुज के सटीक क्षेत्रफल व विकर्ण प्रमेय सिद्ध किए।"}},{"title":{"en":"4. Second-Order Sine Interpolation","hi":"४. द्वितीय-क्रम ज्या अंतर्वेशन"},"body":{"en":"Brahmagupta's Khaṇḍakhādyaka (665 CE) explicitly introduced quadratic interpolation for unequal table steps—equivalent to the Newton–Stirling formula a millennium later.","hi":"खंडखाद्यक (६६५ ई.) में ब्रह्मगुप्त ने असमान अंतराल पर द्वितीय-क्रम अंतर्वेशन सूत्र दिया जो एक सहस्राब्दी बाद न्यूटन-स्टर्लिंग सूत्र के रूप में प्रसिद्ध हुआ।"}}]},"phd":{"monograph":{"en":"In Grahagaṇita (1150 CE), Bhāskara II crossed the decisive conceptual bridge from finite algebra to differential calculus. Seeking exact instantaneous planetary velocity (Tatkālika-gati) at solar eclipse contact moments, he subtracted successive sine-table entries over an infinitesimal step Δθ → 0, obtaining δ(sin θ) = cos θ · δθ and declaring explicitly that at a function's maximum extremum, instantaneous motion vanishes—stating the essence of Rolle's Theorem.\n\nIn the companion Golādhyāya, Bhāskara slices a solid sphere into infinitesimally thin latitudinal circles, sums their circumferences via trigonometric differences to prove surface area A = 4πR², and packs radial pyramids from center to surface to prove volume V = (1/3) A R. Together with Mādhava and Jyeṣṭhadeva's rigorous infinite-series proofs in Yuktibhāṣā, the Siddhānta lineage forms an unbroken, astonishingly modern chapter in the global genesis of calculus.","hi":"ग्रहगणित (११५० ई.) में भास्कराचार्य द्वितीय ने सीमित बीजगणित से अवकल कलन (Differential Calculus) के ऐतिहासिक सेतु को पार किया। सूर्य ग्रहण के क्षणिक स्पर्श-काल हेतु उन्होंने सूक्ष्मतम अंतराल Δθ → 0 पर δ(sin θ) = cos θ · δθ सिद्ध किया और स्पष्ट कहा कि परम फल के चरम बिंदु पर तात्कालिक गति शून्य होती है (रोले प्रमेय का सार)।\n\nगोलाध्याय में उन्होंने गोले को सूक्ष्म अक्षांशीय वलयों में काटकर समाकलन द्वारा पृष्ठीय क्षेत्रफल 4πR² और आयतन (1/3)AR सिद्ध किया।"},"extraPillars":[{"title":{"en":"3. Khahara & Projective Infinity","hi":"३. खहर व प्रक्षेप्य अनंत का स्वरूप"},"body":{"en":"Bhāskara's Bījagaṇita introduces division by zero as 'Khahara' (Ananta-rāśi) noting finite additions leave it invariant—distinguishing symbolic infinity from ordinary finite scalars.","hi":"बीजगणित में भास्कर ने शून्य-भाजक राशि को 'खहर' (अनंत राशि) कहा जो सीमित जोड़-घटाव से अपरिवर्तित रहती है।"}},{"title":{"en":"4. Integration by Finite-Difference Limit","hi":"४. परिमित अंतर सीमा द्वारा समाकलन"},"body":{"en":"Jyeṣṭhadeva's Yuktibhāṣā derives ∫ x^k dx = x^{k+1}/(k+1) using nested geometric sums (Saṅkalita) before applying the limit n → ∞.","hi":"युक्तिभाषा में ज्येष्ठदेव ने n → ∞ सीमा से पहले ज्यामितीय योग (संकलित) द्वारा ∫ x^k dx समाकलन का पूर्ण प्रमाण दिया।"}}]}}},"geology":{"lexicon":[{"term":"Concordia (कॉनकॉर्डिया वक्र)","def":{"en":"Theoretical curve in U-Pb zircon dating where two independent radioactive clocks (²³⁸U and ²³⁵U) yield identical, uncorrupted crystallization ages.","hi":"ज़िरकॉन काल-मापन का वह शुद्ध वक्र जहाँ दो स्वतंत्र रेडियोधर्मी घड़ियाँ (²³⁸U व ²³⁵U) समान अबाधित आयु देती हैं।"}},{"term":"Bridgmanite (ब्रिजमैनाइट)","def":{"en":"High-pressure magnesium-iron silicate perovskite forming ~38% of Earth's total planetary volume inside the lower mantle.","hi":"उच्च दाब वाला सिलिकेट खनिज जो पृथ्वी के कुल आयतन का लगभग ३८% भाग निचले मेंटल में बनाता है।"}},{"term":"LLSVP","def":{"en":"Large Low-Shear-Velocity Provinces—continent-sized thermochemical piles at the core-mantle boundary anchoring deep volcanic mantle plumes.","hi":"क्रोड-मेंटल सीमा पर स्थित महाद्वीप-आकार के तापीय क्षेत्र जो गहरे ज्वालामुखी प्लूम को जन्म देते हैं।"}},{"term":"Deep Time (महा-भू-काल)","def":{"en":"Earth's 4.54-billion-year archive recorded in mineral lattices, fossils, paleomagnetic stripes, and isotopic strata.","hi":"खनिज जाल, जीवाश्मों और समस्थानिक भू-परतों में संचित पृथ्वी के ४.५४ अरब वर्षों का इतिहास।"}}],"sources":["Clair Patterson — Age of Meteorites and the Earth (1956)","Alfred Wegener, Harry Hess & Tuzo Wilson — Plate Tectonics","J. C. G. Walker — Carbonate-Silicate Thermostat (1981)","Gerta Keller & Paul Renne — Deccan Traps & K-Pg Boundary Dating"],"frontier":{"en":"When Did Modern Plate Tectonics Start & What Ignited K-Pg? Geodynamicists actively debate whether Earth operated in a sluggish 'stagnant-lid' regime prior to 3.0 Gya, and continue sharpening CA-ID-TIMS zircon dates to separate the coupled climate blows of the Deccan Traps flood basalts and the Chicxulub bolide impact.","hi":"आधुनिक प्लेट विवर्तनिकी कब आरंभ हुई व K-Pg महा-विलुप्ति: भू-वैज्ञानिक इस पर शोध कर रहे हैं कि ३ अरब वर्ष पूर्व पृथ्वी स्थिर-आवरण (Stagnant-lid) में थी या गतिशील प्लेटों में, और दक्कन ट्रैप्स के लावा विस्फोट व क्षुद्रग्रह प्रभाव का सामूहिक जलवायु असर क्या था।"},"levels":{"student":{"monograph":{"en":"Beneath quiet soil and mountain trails churns a planet-sized slow engine. Earth radiates internal heat left over from planetary accretion and radioactive decay of uranium, thorium, and potassium. That energy drives vast silent convection currents inside the solid yet slowly creeping mantle—shifting continental plates at roughly the speed your fingernails grow.\n\nOver tens of millions of years, fingernail speed builds Everest. Around 50 million years ago, India broke free from Gondwana, raced northward across the Tethys Ocean, and buckled into Eurasia—hoisting ancient seabed limestone fossils eight kilometers into the Himalayan sky.","hi":"शांत मिट्टी और पर्वतों के नीचे एक विशाल धीमा ऊष्मा-इंजन चल रहा है। यूरेनियम, थोरियम और पोटैशियम के रेडियोधर्मी क्षय से मेंटल में संवहन धाराएँ चलती हैं जो महाद्वीपीय प्लेटों को लगभग आपके नाखून बढ़ने की गति से खिसकाती हैं।\n\nकरोड़ों वर्षों में यही धीमी गति एवरेस्ट खड़ा कर देती है—५ करोड़ वर्ष पूर्व भारतीय प्लेट टेथिस सागर पार कर यूरेशिया से टकराई और समुद्री जीवाश्मों को हिमालय के शिखर तक उठा दिया।"},"extraPillars":[{"title":{"en":"3. The Great Oxidation Event (~2.4 Gya)","hi":"३. महा-ऑक्सीजन क्रांति (~२.४ अरब वर्ष पूर्व)"},"body":{"en":"Photosynthetic cyanobacteria pumped free oxygen into ancient oceans, precipitating vast banded iron formations—our planet's primary steel ore—and unlocking high-energy aerobic life.","hi":"सायनोबैक्टीरिया द्वारा छोड़ी गई ऑक्सीजन ने महासागरों के लोहे को बैंडेड आयरन चट्टानों में जमा दिया और जटिल श्वसन वाले जीवन का मार्ग खोला।"}},{"title":{"en":"4. Geodynamo & Solar Wind Shield","hi":"४. भू-डायनेमो व चुंबकीय सुरक्षा कवच"},"body":{"en":"Convecting liquid iron-nickel swirling inside the outer core powers a global dipole magnetic field deflecting lethal solar radiation away from Earth's atmosphere.","hi":"बाह्य द्रव लौह-निकेल क्रोड का संवहन पृथ्वी का चुंबकीय कवच बनाता है जो सौर विकिरण को रोककर वायुमंडल बचाता है।"}}]},"master":{"monograph":{"en":"Earth holds its surface temperature habitable for billions of years despite a steadily brightening Sun thanks to the carbonate–silicate weathering thermostat. When climate warms, rainfall and chemical rock weathering accelerate, drawing atmospheric CO₂ down into ocean limestone. When Earth freezes deeply ('Snowball Earth'), weathering stalls until volcanic degassing rebuilds enough CO₂ to thaw the globe.\n\nTo read such vast epochs reliably, geochronologists rely on Zircon crystals (ZrSiO₄)—tiny chemically armored capsules that eagerly incorporate uranium when crystallizing from magma while rejecting initial lead. Comparing both ²³⁸U and ²³⁵U decay chains checks internal closure automatically, reaching all the way back to 4.404-billion-year Jack Hills minerals.","hi":"सूर्य की चमक धीरे-धीरे बढ़ने के बावजूद पृथ्वी करोड़ों वर्षों से 'कार्बोनेट-सिलिकेट अपक्षय थर्मोस्टेट' के कारण रहने योग्य बनी रही है। ताप बढ़ने पर चट्टानी अपक्षय तेज़ होकर वायुमंडल से CO₂ सोख लेता है, और हिमयुग में ज्वालामुखी गैसें ताप लौटा देती हैं।\n\nज़िरकॉन (ZrSiO₄) क्रिस्टल दो स्वतंत्र यूरेनियम-लेड घड़ियों द्वारा ४.४०४ अरब वर्ष पुराने पृथ्वी के प्रारंभिक क्षणों की शुद्ध आयु प्रमाणित करते हैं।"},"extraPillars":[{"title":{"en":"3. Subduction Hydration & Arc Volcanism","hi":"३. सबडक्शन जलयोजन व ज्वालामुखी चाप"},"body":{"en":"Water trapped inside sinking ocean slabs lowers melting points in the overlying mantle wedge—feeding volatile-rich explosive volcanoes encircling the Pacific Ring of Fire.","hi":"धंसती समुद्री प्लेटों में बंद जल ऊपर के मेंटल का गलनांक घटाता है, जिससे प्रशांत 'रिंग ऑफ फायर' के विस्फोटक ज्वालामुखी जन्म लेते हैं।"}},{"title":{"en":"4. Milankovitch Orbital Climate Cycles","hi":"४. मिलानकोविच कक्षीय जलवायु चक्र"},"body":{"en":"Periodic variations in Earth's eccentricity (100 kyr), axial tilt (41 kyr), and precession (23 kyr) pace Pleistocene ice-sheet advances and retreats.","hi":"पृथ्वी की उत्केंद्रता, अक्षीय झुकाव और अयन-गति के चक्र हिमयुगों के आगमन और पीछे हटने की लय निर्धारित करते हैं।"}}]},"phd":{"monograph":{"en":"High-pressure diamond-anvil physics and global seismic tomography are unveiling an astonishingly structured deep interior. At ~660 km, ringwoodite decomposes into Bridgmanite + ferropericlase; near ~2,700 km at 125 GPa inside the D'' boundary, Bridgmanite undergoes a phase shift to anisotropic Post-Perovskite—altering heat flux escaping the outer core and steering the geodynamo.\n\nSitting atop that thermal boundary are continent-sized LLSVPs spawning titanic mantle plumes. Western India's Deccan Traps—erupting more than a million cubic kilometers of basalt across pulsing fissures around 66 Ma—record such deep planetary volcanism coinciding dynamically with the Chicxulub impact, offering an unparalleled natural laboratory for rapid carbon-cycle disruption, ocean acidification, and mass extinction.","hi":"उच्च-दाब हीरा-एनविल प्रयोग और भूकंपीय टोमोग्राफी पृथ्वी के अद्भुत भीतरी ढांचे को उजागर कर रहे हैं। ६६० किमी पर रिंगवुडाइट ब्रिजमैनाइट में बदलता है और १२५ GPa पर D'' सीमा में पोस्ट-पेरोवस्काइट चरण-परिवर्तन कर क्रोड-ऊष्मा प्रवाह बदलता है।\n\nक्रोड-मेंटल सीमा के LLSVP क्षेत्र विशाल प्लूम पैदा करते हैं—पश्चिमी भारत के दक्कन ट्रैप्स में ६.६ करोड़ वर्ष पूर्व लाखों घन किमी लावा का विस्फोट तीव्र कार्बन चक्र संकट और K-Pg महा-विलुप्ति का अद्वितीय प्राकृतिक अभिलेख है।"},"extraPillars":[{"title":{"en":"3. Clumped-Isotope (Δ⁴⁷) Paleothermometry","hi":"३. क्लम्प्ड-आइसोटोप पुरा-तापमापन"},"body":{"en":"Measuring rare ¹³C–¹⁸O bond ordering inside ancient carbonates determines crystallization temperature directly without needing assumptions about long-vanished seawater δ¹⁸O.","hi":"प्राचीन कार्बोनेट में दुर्लभ ¹³C–¹⁸O बंधों के क्रम से बिना प्राचीन समुद्री जल के अनुमान के प्रत्यक्ष तापमान ज्ञात किया जाता है।"}},{"title":{"en":"4. Whole-Mantle Slab Graveyards","hi":"४. मेंटल में धंसी प्राचीन प्लेटें"},"body":{"en":"Seismic waves move measurably faster through cold subducted crust; tomography reveals the fossilized Farallon and Tethys slabs still resting 2,000+ km beneath modern continents.","hi":"भूकंपीय टोमोग्राफी दिखाती है कि करोड़ों वर्ष पहले डूबे टेथिस और फ़ैरालोन महासागरों की ठंडी चट्टानें आज भी २००० किमी गहराई में मौजूद हैं।"}}]}}}};
    // Merge deep monographs, extra pillars, lexicon, sources & open frontiers into DISCIPLINES
    DISCIPLINES.forEach(d => {
      const ex = EXPANSIONS[d.id];
      if (!ex) return;
      d.lexicon = ex.lexicon || [];
      d.sources = ex.sources || [];
      d.frontier = ex.frontier || null;
      ["student", "master", "phd"].forEach(lv => {
        if (ex.levels && ex.levels[lv]) {
          d.levels[lv].monograph = ex.levels[lv].monograph || null;
          if (ex.levels[lv].extraPillars) {
            d.levels[lv].pillars = [...d.levels[lv].pillars, ...ex.levels[lv].extraPillars];
          }
        }
      });
    });
  
    
export const MIND_STRATA = [
      { id: "jagrat", en: "1. Jāgrat · Conscious Workspace", hi: "१. जाग्रत · कार्यकारी चेतना", desc: { en: "Prefrontal executive broadcast, working memory & sensory binding.", hi: "प्रीफ्रंटल तार्किक ध्यान, कार्यकारी स्मृति व संवेदी बंधन।" } },
      { id: "swapna", en: "2. Svapna · Subconscious Simulation", hi: "२. स्वप्न · अवचेतन व वासना", desc: { en: "Limbic affective priors, REM dream synthesis & habit loops.", hi: "लिम्बिक भावनात्मक संस्कार, स्वप्न रचना व स्वचालित आदतें।" } },
      { id: "dmn", en: "3. Default Mode · Narrative Ego", hi: "३. डिफ़ॉल्ट मोड · अहंकार", desc: { en: "mPFC–PCC autobiographical timeline constructing the 'I'.", hi: "mPFC–PCC तंत्र जो भूत-भविष्य में 'मैं' की कथा गढ़ता है।" } },
      { id: "sushupti", en: "4. Suṣupti · Deep Unconscious", hi: "४. सुषुप्ति · गहन अचेतन", desc: { en: "Delta slow-wave restoration (<4 Hz) & autonomic Markov boundary.", hi: "डेल्टा निद्रा (<4 Hz) व स्वायत्त जीवन-रक्षण।" } },
      { id: "alaya", en: "5. Ālaya-Vijñāna · Collective Depth", hi: "५. आलय-विज्ञान · सामूहिक अचेतन", desc: { en: "Jungian evolutionary archetypes & Yogacara storehouse seeds.", hi: "युंग के आदिम प्रारूप व योगाचार के बीज-संस्कार।" } },
      { id: "turiya", en: "6. Turīya · Pure Non-Dual Witness", hi: "६. तुरीय · शुद्ध साक्षी अधिष्ठान", desc: { en: "Invariant luminous awareness in which all states arise.", hi: "अद्वैत अपरिवर्तनीय चेतना जिसमें समस्त अवस्थाएँ उदित होती हैं।" } }
    ];

    

export const THINKER_NODES = [
  { id: "tk-patanjali", kind: "thinker", era: "~200 BCE", glyph: "◈", anchorId: "human-mind", offset: [-6.5, 0, -5.5], title: { en: "Patañjali · Yoga Sūtras", hi: "पतंजलि · योगसूत्र" }, summary: { en: "8-fold attentional phenomenology (citta-vṛtti-nirodha).", hi: "चित्त-वृत्ति-निरोध एवं अष्टांग ध्यान विज्ञान।" } },
  { id: "tk-shankara", kind: "thinker", era: "788–820 CE", glyph: "ॐ", anchorId: "philosophy", offset: [-7.0, 0, 5.2], title: { en: "Ādi Śaṅkara · Advaita", hi: "आदि शंकराचार्य · अद्वैत" }, summary: { en: "Non-dual epistemic critique of subject–object duality.", hi: "अद्वैत वेदांत एवं द्रष्टा-दृश्य विवेक।" } },
  { id: "tk-aryabhata", kind: "thinker", era: "476–550 CE", glyph: "☉", anchorId: "khagolshastra", offset: [6.8, 0, -6.0], title: { en: "Āryabhaṭa · Āryabhaṭīya", hi: "आर्यभट · आर्यभटीय" }, summary: { en: "Diurnal Earth rotation, Kuṭṭaka Diophantine solver & Ardha-jyā tables.", hi: "पृथ्वी का घूर्णन, कुट्टक समीकरण और अर्ध-ज्या त्रिकोणमिति।" } },
  { id: "tk-bhaskara", kind: "thinker", era: "1114–1185 CE", glyph: "∫", anchorId: "siddhanta", offset: [7.2, 0, 5.4], title: { en: "Bhāskara II · Siddhānta Śiromaṇi", hi: "भास्कराचार्य द्वितीय · सिद्धांत शिरोमणि" }, summary: { en: "Tātkālika instantaneous motion (proto-calculus) & Cakravāla Pell solver.", hi: "तात्कालिक गति (कलन का आदि रूप) व चक्रवाल विधि।" } },
  { id: "tk-dirac", kind: "thinker", era: "1928–1948 CE", glyph: "ψ", anchorId: "quantum", offset: [0.5, 0, -7.8], title: { en: "Dirac & Feynman · QFT", hi: "डिराक व फाइनमैन · क्वांटम क्षेत्र" }, summary: { en: "Relativistic spinors, path integrals & gauge symmetry.", hi: "सापेक्षिक स्पिनर, पाथ-इंटीग्रल व गेज सममिति।" } },
  { id: "tk-friston", kind: "thinker", era: "2010–Present", glyph: "Ψ", anchorId: "psychology", offset: [-1.5, 0, 7.6], title: { en: "Friston & Tononi · FEP / IIT", hi: "फ्रिस्टन व टोनोनी · चेतना मॉडल" }, summary: { en: "Free Energy Principle, Markov blankets & Integrated Information (Φ).", hi: "मुक्त-ऊर्जा सिद्धांत, मार्कोव ब्लैंकेट व एकीकृत सूचना (Φ)।" } }
];
