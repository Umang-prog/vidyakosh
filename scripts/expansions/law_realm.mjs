export const LAW_EXPANSIONS = {
  science: {
    lexicon: [
      { term: "Falsifiability (असत्यपनीयता)", def: { en: "Karl Popper's demarcation criterion: a scientific claim must specify concrete observations capable of refuting it.", hi: "कार्ल पॉपर की कसौटी: कोई वैज्ञानिक सिद्धांत स्पष्ट बताता है कि कौन सा प्रेक्षण उसे गलत सिद्ध कर देगा।" } },
      { term: "Emergence (उद्भव)", def: { en: "Macroscopic laws, patterns, or symmetries that arise robustly from many interacting micro-parts yet cannot be trivially guessed from one isolated part.", hi: "सूक्ष्म घटकों की सामूहिक अंतःक्रिया से उत्पन्न होने वाले नए स्थूल गुण और नियम, जो अकेले घटक में नहीं दिखते।" } },
      { term: "Do-Calculus (डू-कैलकुलस)", def: { en: "Judea Pearl's formal graphical calculus separating true causal intervention P(Y | do(X)) from passive observational correlation P(Y | X).", hi: "जूडा पर्ल का कारण-गणित जो वास्तविक हस्तक्षेप को केवल निष्क्रिय सहसंबंध से अलग करता है।" } },
      { term: "Renormalization (पुनर्सामान्यीकरण)", def: { en: "Mathematical coarse-graining tracking how effective physical constants and laws change smoothly with observation scale.", hi: "अवलोकन के पैमाने के बदलने पर भौतिक स्थिरांकों और प्रभावी नियमों के परिवर्तन को मापने वाली विधि।" } }
    ],
    sources: [
      "Karl Popper — The Logic of Scientific Discovery (1934)",
      "Thomas Kuhn — The Structure of Scientific Revolutions (1962)",
      "P. W. Anderson — 'More Is Different' (Science, 1972)",
      "Judea Pearl — Causality (2009)",
      "Claude Shannon — A Mathematical Theory of Communication (1948)"
    ],
    frontier: {
      en: "The Crisis of High-Complexity Modeling: In climate ecosystems, macroeconomics, and deep neural networks with billions of parameters, classical single-variable falsification blurs—forcing science to invent new standards of causal interpretability, ensemble uncertainty, and out-of-distribution robustness.",
      hi: "उच्च-जटिलता मॉडलों की चुनौती: जलवायु पारिस्थितिकी, अर्थव्यवस्था और अरबों पैरामीटर वाले न्यूरल नेटवर्क में एकल-चर परीक्षण कठिन हो जाता है—जिससे विज्ञान को नए कारण-विश्लेषण और अनिश्चितता मानक गढ़ने पड़ रहे हैं।"
    },
    levels: {
      student: {
        monograph: {
          en: "Mature scientific literacy means understanding why science is trustworthy precisely because it never claims absolute infallibility. A textbook answer is only a snapshot of our best surviving hypothesis after thousands of attempts to break it. Every credible measurement comes paired with an error bar, every correlation demands a search for hidden confounding causes, and every bold claim requires independent replication by skeptics using different instruments.\n\nThinking scientifically also builds immunity against subtle self-deception. When you start with a hypothesis you genuinely want to be true, human confirmation bias silently selects supportive anecdotes. Blinded trials, pre-registered predictions, and Bayesian updating force honesty: if a surprising observation fits your rival theory ten times better than yours, your confidence must shift proportionally—even when that hurts your pride.",
          hi: "परिपक्व वैज्ञानिक दृष्टिकोण का अर्थ यह जानना है कि विज्ञान इसीलिए विश्वसनीय है क्योंकि वह कभी पूर्ण अचूकता का दावा नहीं करता। पाठ्यपुस्तक का नियम केवल उस सर्वश्रेष्ठ परिकल्पना का चित्र है जो उसे तोड़ने के हजारों प्रयासों के बाद भी जीवित बची हो। हर सटीक मापन के साथ त्रुटि-सीमा (Error Bar) होती है, और हर सहसंबंध के पीछे छिपे कारक की जाँच आवश्यक होती है।\n\nवैज्ञानिक चिंतन आत्म-भ्रम से भी बचाता है। जब हम किसी बात को सच मानना चाहते हैं, तो मन चुपचाप केवल अनुकूल उदाहरण चुन लेता है। इसलिए नियंत्रित प्रयोग, पूर्व-पंजीकृत अनुमान और बेजियन अद्यतन ईमानदारी सुनिश्चित करते हैं: यदि नया प्रमाण विरोधी सिद्धांत से बेहतर मेल खाए, तो विश्वास को उसी अनुपात में बदलना ही सत्य-निष्ठा है।"
        },
        extraPillars: [
          { title: { en: "3. Orders of Magnitude & Fermi Estimation", hi: "३. परिमाण की कोटि व फर्मी अनुमान" }, body: { en: "Expert scientists rapidly sanity-check wild claims using dimensional analysis and back-of-the-envelope Fermi estimates (powers of ten) before running expensive simulations.", hi: "अनुभवी वैज्ञानिक बड़े दावों की जांच तुरंत विमा-विश्लेषण और १० की घातों वाले त्वरित फर्मी अनुमानों से कर लेते हैं।" } },
          { title: { en: "4. Replication Crisis & Open Verification", hi: "४. पुनरावृत्ति संकट व खुला सत्यापन" }, body: { en: "Sharing raw data, code, and negative results prevents publication bias and allows global communities to stress-test fragile statistical effects.", hi: "कच्चा डेटा, कोड और नकारात्मक परिणाम साझा करने से प्रकाशन पूर्वाग्रह घटता है और निष्कर्ष अधिक ठोस होते हैं।" } }
        ]
      },
      master: {
        monograph: {
          en: "Science evolves across distinct regimes. During 'normal science,' communities sharpen measurements and solve puzzles inside a shared paradigm—until stubborn anomalies accumulate and force a structural shift (heliocentrism, relativity, quantum mechanics, plate tectonics). Yet new paradigms rarely erase old ones; they reveal the old equations as exact limiting cases inside restricted domains (Newton emerges from Einstein at low velocity and weak curvature).\n\nSimultaneously, Complexity Science illuminates why nature organizes itself across nested scales. Near critical phase transitions—such as water boiling, magnets aligning, or neural avalanches firing—correlations stretch across the entire system, yielding universal power-law scaling laws independent of microscopic material details.",
          hi: "विज्ञान विभिन्न चरणों में आगे बढ़ता है। 'सामान्य विज्ञान' के दौरान शोधकर्ता स्वीकृत प्रतिमान में सटीकता बढ़ाते हैं, जब तक गंभीर विसंगतियाँ किसी नई वैज्ञानिक क्रांति (जैसे सापेक्षता या क्वांटम) को जन्म न दें। नया सिद्धांत पुराने को पूरी तरह मिटाता नहीं, बल्कि उसे एक सीमित क्षेत्र के विशेष मामले के रूप में समाहित कर लेता है।\n\nजटिलता विज्ञान दर्शाता है कि प्रकृति क्रांतिक बिंदुओं (Phase Transitions)—जैसे जल का उबलना या चुंबकीय संरेखण—पर कैसे सार्वभौमिक पावर-लॉ नियम दिखाती है जो सूक्ष्म पदार्थ के ब्योरे से स्वतंत्र होते हैं।"
        },
        extraPillars: [
          { title: { en: "3. Ashby's Law of Requisite Variety", hi: "३. ऐशबी का आवश्यक विविधता नियम" }, body: { en: "In cybernetics, a regulator can stabilize a complex environment only if its internal control repertoire possesses at least as much adaptive variety as the disturbances it faces.", hi: "साइबरनेटिक्स के अनुसार कोई नियंत्रण तंत्र जटिल पर्यावरण को तभी संतुलित रख सकता है जब उसके भीतर पर्याप्त अनुकूली विविधता हो।" } },
          { title: { en: "4. Non-Equilibrium Steady States", hi: "४. गैर-संतुलन स्थिर अवस्थाएँ" }, body: { en: "Unlike closed boxes decaying into dead equilibrium, hurricanes, stars, and living cells sustain ordered form by continuously exporting entropy into their surroundings.", hi: "बंद बक्सों के विपरीत तारे, चक्रवात और जीवित कोशिकाएँ आसपास के वातावरण में एन्ट्रॉपी छोड़ते हुए अपनी सुव्यवस्थित संरचना बनाए रखती हैं।" } }
        ]
      },
      phd: {
        monograph: {
          en: "At the PhD epistemology frontier, information theory, computation, and physics merge into a single meta-language. Landauer's principle proves erasing a single classical bit of information inevitably dissipates at least k_B T ln(2) of heat into the environment—turning knowledge itself into a thermodynamic resource. Algorithmic Information Theory (Solomonoff, Kolmogorov, Chaitin) formalizes Occam's Razor mathematically: the optimal predictor assigns highest prior weight to the shortest executable program reproducing observations, though Chaitin's incompleteness proves exact minimal program length K(s) is uncomputable.\n\nMeanwhile, Kenneth Wilson's Renormalization Group reframes scientific ontology altogether: reality behaves as an Effective Field Theory tower where high-energy micro-details neatly decouple from low-energy laws, except inside fine-tuned relevant parameters like the Higgs mass or cosmological constant.",
          hi: "पीएचडी स्तर पर सूचना सिद्धांत, संगणना और भौतिकी एक ही महा-भाषा में मिल जाते हैं। लैन्डाउअर सिद्धांत सिद्ध करता है कि सूचना का एक बिट मिटाने पर न्यूनतम k_B T ln(2) ऊष्मा मुक्त होती है—जिससे ज्ञान स्वयं ऊष्मागतिकीय राशि बन जाता है। कोलमोगोरोव-सोलोमोनोफ सिद्धांत ऑकम के उस्तरे को गणितीय रूप देता है कि सबसे छोटा प्रोग्राम सर्वोत्तम व्याख्या है।\n\nकेनेथ विल्सन का पुनर्सामान्यीकरण समूह दर्शाता है कि वास्तविकता प्रभावी सिद्धांतों (Effective Theories) की एक सीढ़ी है जहाँ उच्च-ऊर्जा विवरण निम्न-ऊर्जा नियमों से स्वच्छ रूप से पृथक हो जाते हैं।"
        },
        extraPillars: [
          { title: { en: "3. Algorithmic Probability & Universal Priors", hi: "३. एल्गोरिद्मिक प्रायिकता व सार्वभौमिक पूर्वधारणा" }, body: { en: "Solomonoff induction proves compression and prediction are mathematically dual: discovering shorter structural laws minimizes cumulative forecasting error across computable universes.", hi: "सोलोमोनोफ आगमन सिद्ध करता है कि डेटा का संपीड़न और सटीक भविष्यवाणी गणितीय रूप से एक ही सिक्के के दो पहलू हैं।" } },
          { title: { en: "4. Structural Limits of Causal Identifiability", hi: "४. कारण-पहचान की संरचनात्मक सीमाएँ" }, body: { en: "Even with infinite observational data, unmeasured confounders can render two opposite causal graphs empirically indistinguishable unless experimental intervention or instrumental variables break symmetry.", hi: "असीमित प्रेक्षण डेटा होने पर भी अज्ञात भ्रामक चरों की स्थिति में हस्तक्षेप प्रयोग के बिना दो विपरीत कारण-मॉडलों में भेद असंभव हो सकता है।" } }
        ]
      }
    }
  },

  quantum: {
    lexicon: [
      { term: "Superposition (अध्यारोपण)", def: { en: "Coherent linear combination of basis quantum states α|0⟩ + β|1⟩ where complex phases interfere before measurement yields probabilities.", hi: "मूल क्वांटम अवस्थाओं का सुसंगत रैखिक संयोजन α|0⟩ + β|1⟩, जहाँ मापन से पहले तरंग-कलाएँ परस्पर व्यतिकरण करती हैं।" } },
      { term: "Entanglement (क्वांटम उलझाव)", def: { en: "Non-separable composite quantum state |Ψ⟩_AB that cannot be factored into independent states of A and B, producing correlations violating Bell's inequality.", hi: "ऐसी अविभाज्य संयुक्त क्वांटम अवस्था जिसे अलग-अलग कणों के गुणनफल में नहीं बाँटा जा सकता।" } },
      { term: "Decoherence (डिकोहेरेंस)", def: { en: "Rapid leakage of quantum phase coherence into surrounding environmental degrees of freedom, suppressing interference and producing classical-looking statistics.", hi: "पर्यावरण के साथ अंतःक्रिया से क्वांटम कला-सुसंगति का तीव्र क्षय, जिससे स्थूल जगत शास्त्रीय प्रतीत होता है।" } },
      { term: "Gauge Symmetry (गेज सममिति)", def: { en: "Local phase or internal-space invariance demanding mediating force fields (photons, gluons, W/Z bosons) to preserve covariance.", hi: "स्थानीय आंतरिक सममिति जो बल-वाहक क्षेत्रों (फोटॉन, ग्लूऑन, W/Z) के अस्तित्व को अनिवार्य बनाती है।" } }
    ],
    sources: [
      "P. A. M. Dirac — The Principles of Quantum Mechanics (1930)",
      "John S. Bell — 'On the Einstein Podolsky Rosen Paradox' (1964)",
      "Wojciech Zurek — Decoherence & Quantum Darwinism",
      "Steven Weinberg — The Quantum Theory of Fields (Vol. 1–3)",
      "Juan Maldacena — AdS/CFT Correspondence (1998)"
    ],
    frontier: {
      en: "The Measurement Problem & Quantum Gravity: Unitary Schrödinger evolution never collapses a superposition, yet laboratories record definite single outcomes. Whether nature chooses Everettian branching, Bohmian guidance, spontaneous collapse (GRW), or relational/QBist updates remains hotly debated—alongside how smooth curved spacetime emerges from discrete Planck-scale quantum entanglement.",
      hi: "मापन समस्या व क्वांटम गुरुत्व: श्रोडिंगर समीकरण तरंग-फलन को कभी संकुचित नहीं करता, किंतु प्रयोगशाला में हमें निश्चित एकल परिणाम मिलते हैं। बहु-जगत (Everett), बोहमियन तरंग, GRW या रिलेशनल व्याख्या में से कौन अंतिम सत्य है—यह आज भी भौतिकी का सबसे गहरा खुला प्रश्न है।"
    },
    levels: {
      student: {
        monograph: {
          en: "Classical intuition assumes every object possesses definite position and speed simultaneously even when nobody looks. Quantum mechanics overturns that comfort completely: before observation, microscopic nature travels as a complex wave of possibilities whose amplitude can cancel itself out or reinforce itself—just like ripples overlapping on a dark pond.\n\nFire single electrons one at a time through two narrow slits onto a detector screen. Each arrival flashes as a crisp single dot, yet after thousands of electrons pass separately, bright and dark interference stripes appear! If you secretly place a detector to check which slit each electron entered, the stripes vanish immediately. That single experiment reveals the heart of the quantum world: Nature tracks indistinguishable histories via wave amplitudes, and acquiring 'which-way' information destroys coherent interference.",
          hi: "हमारी दैनिक समझ मानती है कि कोई भी वस्तु देखे बिना भी निश्चित स्थान और गति पर होती है। क्वांटम यांत्रिकी इस धारणा को पलट देती है: मापन से पहले सूक्ष्म प्रकृति संभावनाओं की जटिल तरंग के रूप में चलती है जिसके शिखर परस्पर जुड़ते या कटते हैं।\n\nदो सूक्ष्म छिद्रों से एक-एक करके इलेक्ट्रॉन छोड़ने पर प्रत्येक इलेक्ट्रॉन स्क्रीन पर एक बिंदु के रूप में गिरता है, किंतु हजारों इलेक्ट्रॉनों के बाद चमकदार और काली व्यतिकरण पट्टियाँ उभर आती हैं! यदि आप यह देखने के लिए संसूचक लगा दें कि इलेक्ट्रॉन किस छिद्र से गुज़रा, तो पट्टियाँ तुरंत गायब हो जाती हैं।"
        },
        extraPillars: [
          { title: { en: "3. Quantized Energy & Atomic Stability", hi: "३. ऊर्जा का क्वांटीकरण व परमाणु स्थायित्व" }, body: { en: "In classical physics, orbiting electrons would radiate away energy and collapse into the nucleus in fractions of a nanosecond. Standing electron waves permit only discrete resonant shells, stabilizing all chemistry and starlight spectra.", hi: "शास्त्रीय भौतिकी के अनुसार घूमता इलेक्ट्रॉन क्षण भर में नाभिक में गिर जाना चाहिए था; केवल स्थिर अनुनादी तरंग-कक्षकों के कारण परमाणु और संपूर्ण रसायन स्थिर हैं।" } },
          { title: { en: "4. Spin & Pauli Exclusion Architecture", hi: "४. स्पिन व पाउली अपवर्जन सिद्धांत" }, body: { en: "Two identical fermions (like electrons) cannot occupy the exact same quantum state—creating electron shells, chemical valence, solid matter rigidity, and preventing white-dwarf stars from collapsing under gravity.", hi: "दो समान फर्मियॉन (जैसे इलेक्ट्रॉन) एक ही क्वांटम अवस्था में नहीं रह सकते—इसी से आवर्त सारणी, ठोस पदार्थ की कठोरता और श्वेत वामन तारों का संतुलन बना रहता है।" } }
        ]
      },
      master: {
        monograph: {
          en: "Formally, quantum mechanics replaces phase-space coordinates with complex Hilbert space vectors |ψ⟩ and Hermitian operators Â. Time evolution is strictly reversible and unitary (U = e^{−iĤt/ℏ}), preserving total probability norm. Non-commuting observables ([x̂, p̂] = iℏ, [Ŝ_x, Ŝ_y] = iℏŜ_z) make simultaneous sharp eigenstates mathematically impossible.\n\nTwo milestones expose how radically quantum reality departs from local realism. First, John Bell's 1964 inequality—confirmed by Aspect, Clauser, and Zeilinger's loophole-free experiments—proves that entangled correlations cannot be explained by any pre-written local instructions hidden inside particles. Second, environmental decoherence (Zurek) explains why macroscopic cats are never seen alive-and-dead: air molecules and thermal photons entangle with macroscopic objects in ~10⁻²⁰ seconds, washing out visible cross-terms while preserving global entanglement.",
          hi: "गणितीय रूप से क्वांटम यांत्रिकी अवस्थाओं को जटिल हिल्बर्ट समष्टि सदिश |ψ⟩ और प्रेक्षणियों को हर्मिटियन ऑपरेटर Â बनाती है। समय-विकास पूर्णतः एकात्मक (Unitary) होता है। गैर-क्रमविनिमेय ऑपरेटर ([x̂, p̂] = iℏ) सिद्ध करते हैं कि स्थिति और संवेग एक साथ पूर्णतः निश्चित नहीं हो सकते।\n\nजॉन बेल के १९६४ के प्रमेय और नोबेल-पुरस्कृत प्रयोगों ने सिद्ध किया कि क्वांटम उलझाव को किसी स्थानीय गुप्त निर्देश से नहीं समझाया जा सकता। वहीं पर्यावरणीय डिकोहेरेंस बताता है कि स्थूल वस्तुएँ हमें शास्त्रीय क्यों दिखती हैं—वायु कण और फोटॉन सूक्ष्मतम क्षण में उनसे उलझकर व्यतिकरण पदों को अदृश्य कर देते हैं।"
        },
        extraPillars: [
          { title: { en: "3. Quantum Error Correction & Entanglement Structure", hi: "३. क्वांटम त्रुटि सुधार व उलझाव संरचना" }, body: { en: "Because unknown quantum states cannot be copied (No-Cloning Theorem), fault-tolerant quantum computers encode logical qubits non-locally across entangled surface-code patches.", hi: "अज्ञात क्वांटम अवस्था की प्रतिलिपि नहीं बन सकती (नो-क्लोनिंग प्रमेय), अतः क्वांटम कंप्यूटर सूचना को अनेक उलझे क्यूबिट में वितरित कर सुरक्षित रखते हैं।" } },
          { title: { en: "4. Berry Phase & Geometric Quantum Memory", hi: "४. बेरी कला व ज्यामितीय क्वांटम स्मृति" }, body: { en: "When a quantum Hamiltonian cycles adiabatically around a closed loop in parameter space, the wavefunction acquires a purely geometric phase dependent only on enclosed curvature—driving topological materials.", hi: "पैरामीटर समष्टि में चक्रीय परिवर्तन के बाद तरंग-फलन को केवल मार्ग की वक्रता पर निर्भर ज्यामितीय कला (Berry Phase) प्राप्त होती है।" } }
        ]
      },
      phd: {
        monograph: {
          en: "In full relativistic Quantum Field Theory (QFT), the very concept of a localized 'particle' dissolves into a secondary bookkeeping label. Fundamental reality consists of operator-valued fields spanning all of spacetime—electron fields, quark fields, electromagnetic fields—whose vacuum state |Ω⟩ teems with non-vanishing zero-point fluctuations and entanglement across spacelike horizons (Reeh–Schlieder theorem). Scattering amplitudes emerge from summing infinitely many Feynman path-integral histories weighted by exp(iS/ℏ), regularized via Wilsonian effective field theory.\n\nAt the deepest contemporary edge, quantum information theory and gravitational geometry fuse unexpectedly. The Ryu–Takayanagi formula shows entanglement entropy across a region of a boundary conformal field theory literally equals minimal horizon area inside a higher-dimensional anti-de Sitter bulk. Together with quantum error-correcting tensor networks, this suggests smooth spacetime itself is not fundamental—it may be a macroscopic hologram stitched together by quantum entanglement.",
          hi: "पूर्ण सापेक्षिक क्वांटम क्षेत्र सिद्धांत (QFT) में 'कण' की धारणा भी मूल नहीं रहती; मूल वास्तविकता संपूर्ण दिक्-काल में व्याप्त ऑपरेटर-क्षेत्र (इलेक्ट्रॉन, क्वार्क, विद्युत-चुंबकीय क्षेत्र) हैं, जिनका निर्वात भी शून्य-बिंदु कंपन और उलझाव से भरा होता है (री-श्लीडर प्रमेय)।\n\nआधुनिक शोध के शिखर पर क्वांटम सूचना और गुरुत्वीय ज्यामिति एक हो रहे हैं। रियू-ताकायानागी सूत्र दर्शाता है कि सीमा पर क्वांटम उलझाव एन्ट्रॉपी आंतरिक दिक्-काल के न्यूनतम क्षेत्रफल के समानुपाती है—जिसका अर्थ है कि स्वयं दिक्-काल क्वांटम उलझाव के धागों से बुना हुआ होलोग्राफिक उद्भव हो सकता है।"
        },
        extraPillars: [
          { title: { en: "3. Reeh–Schlieder Vacuum Entanglement", hi: "३. री-श्लीडर निर्वात उलझाव प्रमेय" }, body: { en: "Even the empty QFT Minkowski vacuum is cyclically entangled across arbitrarily distant spacelike regions—local operations inside one lab can theoretically prepare approximations to any global field state.", hi: "QFT का शून्य निर्वात भी दूरी के बावजूद गहन रूप से उलझा होता है, जिससे निर्वात केवल 'रिक्त स्थान' नहीं बल्कि एक समृद्ध क्वांटम संरचना सिद्ध होता है।" } },
          { title: { en: "4. Spontaneous Symmetry Breaking & Higgs Field", hi: "४. स्वतः सममिति भंग व हिग्स क्षेत्र" }, body: { en: "The electroweak vacuum sits in a Mexican-hat potential minimum with non-zero expectation value ⟨H⟩ ≈ 246 GeV, giving W/Z bosons and fundamental fermions their inertial mass without violating local gauge invariance.", hi: "हिग्स क्षेत्र के शून्येतर निर्वात मान (२४६ GeV) के कारण गेज सममिति भंग हुए बिना कणों को द्रव्यमान प्राप्त होता है।" } }
        ]
      }
    }
  },

  physics: {
    lexicon: [
      { term: "Stationary Action (स्थिर क्रिया)", def: { en: "Physical paths extremize the integrated Lagrangian S = ∫(T − V)dt; classical motion balances kinetic and potential histories.", hi: "प्रकृति केवल वह पथ चुनती है जहाँ क्रिया समाकल S = ∫(T − V)dt स्थिर/न्यूनतम हो।" } },
      { term: "Geodesic (जियोडेसिक)", def: { en: "The straightest possible worldline through curved 4D Lorentzian spacetime followed by freely falling bodies and light rays.", hi: "वक्र ४-आयामी दिक्-काल में मुक्त रूप से गिरते पिंडों या प्रकाश द्वारा तय किया जाने वाला सरलतम पथ।" } },
      { term: "Entropy (एन्ट्रॉपी)", def: { en: "Statistical measure S = k_B ln Ω counting microscopic particle arrangements matching one macroscopic observable state.", hi: "किसी स्थूल अवस्था के अनुरूप सूक्ष्म विन्यासों की संख्या Ω का लघुगणक माप।" } },
      { term: "Noether Current (नोदर धारा)", def: { en: "The exact conserved quantity guaranteed by Emmy Noether's theorem for every continuous differentiable symmetry of a physical action.", hi: "एमी नोदर के प्रमेय द्वारा प्रत्येक सतत सममिति से प्राप्त सटीक संरक्षित भौतिक राशि।" } }
    ],
    sources: [
      "Emmy Noether — Invariante Variationsprobleme (1918)",
      "Albert Einstein — Die Feldgleichungen der Gravitation (1915)",
      "Ludwig Boltzmann — Lectures on Gas Theory (1896)",
      "Ted Jacobson — Thermodynamics of Spacetime (1995)"
    ],
    frontier: {
      en: "Is Gravity Fundamental or Emergent Thermodynamics? Einstein's equations emerge identically from horizon entropy laws (δQ = T dS), raising the radical possibility that spacetime curvature is not a quantized fundamental field like the photon, but an emergent statistical elasticity of deeper microscopic information.",
      hi: "क्या गुरुत्व मूल बल है या ऊष्मागतिकीय उद्भव? आइंस्टीन के क्षेत्र समीकरण क्षितिज एन्ट्रॉपी नियम (δQ = T dS) से स्वतः निकल आते हैं—जिससे प्रश्न उठता है कि क्या दिक्-काल वक्रता सूक्ष्म सूचना की सांख्यिकीय लोच मात्र है?"
    },
    levels: {
      student: {
        monograph: {
          en: "Physics searches for deep unity beneath bewildering surface variety. The same gravitational law that arcs a tossed pebble guides the Moon around Earth and binds superclusters across millions of light-years. James Clerk Maxwell united electricity, magnetism, and optics into four compact equations predicting that light itself is a self-sustaining electromagnetic ripple traveling at c.\n\nThermodynamics completes that picture by introducing direction. While mechanical laws happily run backward in a movie, cream never un-mixes from coffee and broken glass never leaps back into a goblet. Entropy—the overwhelming statistical preference of chaotic arrangements over rare ordered ones—gives time its relentless arrow from birth to decay.",
          hi: "भौतिक विज्ञान सतही विविधता के भीतर गहरी एकता खोजता है। वही गुरुत्व जो फेंके गए पत्थर को पृथ्वी पर झुकाता है, चंद्रमा को कक्षा में रखता है और आकाशगंगाओं को बांधता है। मैक्सवेल ने विद्युत, चुंबकत्व और प्रकाश को एक ही समीकरण तंत्र में पिरोया।\n\nऊष्मागतिकी इस चित्र में समय की दिशा जोड़ती है। यांत्रिक समीकरण समय में आगे-पीछे दोनों चल सकते हैं, किंतु दूध में घुली चाय कभी स्वयं अलग नहीं होती। एन्ट्रॉपी—अव्यवस्थित विन्यासों की अत्यधिक सांख्यिकीय प्राथमिकता—ही समय को उसका एकतरफा तीर देती है।"
        },
        extraPillars: [
          { title: { en: "3. Equivalence Principle of Gravity", hi: "३. गुरुत्व का तुल्यता सिद्धांत" }, body: { en: "Inside a windowless elevator, uniform gravitational pull and constant rocket acceleration are indistinguishable—the key clue leading Einstein from force-gravity to curved spacetime geometry.", hi: "बिना खिड़की वाले कक्ष में समान गुरुत्व और त्वरण में भेद नहीं किया जा सकता—यही विचार आइंस्टीन को वक्र दिक्-काल तक ले गया।" } },
          { title: { en: "4. Conservation Laws as Bookkeeping", hi: "४. संरक्षण नियम व प्रकृति की सटीकता" }, body: { en: "Energy, momentum, angular momentum, and charge never vanish—they merely transform between kinetic motion, fields, mass (E=mc²), and thermal radiation.", hi: "ऊर्जा, संवेग, कोणीय संवेग और आवेश कभी नष्ट नहीं होते; वे केवल एक रूप से दूसरे रूप में रूपांतरित होते हैं।" } }
        ]
      },
      master: {
        monograph: {
          en: "Beneath Newton's vector forces lies the far deeper Lagrangian and Hamiltonian formulation of mechanics. Every physical system carries a scalar Action integral S = ∫L dt; nature explores every conceivable path and follows the trajectory along which tiny variations leave S unchanged (δS = 0). Emmy Noether crowned this framework by proving symmetries dictate conservation: shift the universe in time and energy stays constant; shift in space and momentum holds; rotate smoothly and angular momentum survives.\n\nIn General Relativity, gravity ceases to be a force acting across space. Stress-energy density T_μν actively curves the four-dimensional Lorentzian metric g_μν, and free bodies follow straightest geodesics—experiencing zero local force while diverging via tidal Riemann curvature.",
          hi: "न्यूटन के बल-समीकरणों के नीचे लाग्रांजियन और हैमिल्टनियन यांत्रिकी का गहरा सौंदर्य निहित है। प्रकृति प्रत्येक पथ को तोलकर वह मार्ग चुनती है जहाँ क्रिया समाकल S स्थिर (δS = 0) हो। एमी नोदर ने सिद्ध किया कि सममिति ही संरक्षण नियमों की जननी है।\n\nसामान्य सापेक्षता में गुरुत्व कोई खिंचाव बल नहीं है: ऊर्जा-संवेग T_μν दिक्-काल की ज्यामिति g_μν को मोड़ता है और मुक्त पिंड उस वक्र सतह पर सरलतम जियोडेसिक पथ पर चलते हैं।"
        },
        extraPillars: [
          { title: { en: "3. Gravitational Waves & Interferometry", hi: "३. गुरुत्वीय तरंगें व लेज़र इंटरफेरोमेट्री" }, body: { en: "Accelerating asymmetric masses ripple spacetime itself at c. LIGO detects strains h ~ 10⁻²¹—less than a thousandth of a proton diameter stretched across 4-kilometer arms.", hi: "त्वरित भारी पिंड स्वयं दिक्-काल में तरंगें उत्पन्न करते हैं; LIGO प्रोटॉन के हजारवें भाग से भी सूक्ष्म खिंचाव माप लेता है।" } },
          { title: { en: "4. Liouville's Theorem & Phase-Space Fluid", hi: "४. लियुविल प्रमेय व फेज़-स्पेस संरक्षण" }, body: { en: "Hamiltonian dynamics flows like an incompressible fluid in phase space: while shapes distort wildly under chaos, total enclosed volume remains strictly conserved.", hi: "हैमिल्टनियन गति फेज़-समष्टि में असंपीड्य द्रव की भाँति बहती है—आकृति बदलती है, पर कुल आयतन स्थिर रहता है।" } }
        ]
      },
      phd: {
        monograph: {
          en: "At the PhD horizon, theoretical physics confronts deep cracks in both perturbative gravity and equilibrium thermodynamics. Quantizing the Einstein–Hilbert action directly generates infinitely many non-renormalizable counterterms above the Planck scale (1.22×10¹⁹ GeV). Yet black holes themselves drop luminous breadcrumbs: Bekenstein and Hawking proved their entropy scales strictly with horizon area A/(4Gℏ) rather than enclosed volume—implying maximal information density in nature is holographic.\n\nMeanwhile, condensed-matter physics reveals topological invariants (Chern numbers, Berry curvature, braiding anyons) surviving smooth noise without local symmetry breaking, while exact fluctuation theorems (Crooks, Jarzynski) uncover rigorous equalities governing living cells and molecular motors pushed violently far from thermodynamic equilibrium.",
          hi: "पीएचडी स्तर पर सैद्धांतिक भौतिकी पर्टर्बेटिव गुरुत्व और संतुलन ऊष्मागतिकी की गहरी सीमाओं से टकराती है। प्लांक ऊर्जा से ऊपर आइंस्टीन-हिल्बर्ट क्रिया अनंत काउंटरटर्म माँगती है। फिर भी ब्लैक होल संकेत देते हैं कि एन्ट्रॉपी आयतन के बजाय क्षितिज क्षेत्रफल A/(4Gℏ) के समानुपाती होती है—अर्थात् प्रकृति में अधिकतम सूचना होलोग्राफिक है।\n\nउधर टोपोलॉजिकल चरण (चेर्न संख्या, एनीऑन) और जारज़िंस्की गैर-संतुलन समीकरण सूक्ष्म अराजकता में भी सटीक अपरिवर्तनीय नियम प्रकट करते हैं।"
        },
        extraPillars: [
          { title: { en: "3. Penrose Weyl Curvature Hypothesis", hi: "३. पेनरोज़ वेइल वक्रता परिकल्पना" }, body: { en: "To explain our astonishingly low-entropy Big Bang, Penrose noted tidal Weyl curvature vanished near the initial boundary while diverging wildly inside late black holes—providing a geometric arrow of time.", hi: "अत्यंत निम्न-एन्ट्रॉपी बिग बैंग को समझाने हेतु पेनरोज़ ने दर्शाया कि आरंभ में ज्वारीय वेइल वक्रता लगभग शून्य थी और अंत में ब्लैक होल में अनंत हो जाती है।" } },
          { title: { en: "4. Anomalies & Topological Obstructions", hi: "४. क्वांटम विसंगतियाँ व टोपोलॉजिकल अवरोध" }, body: { en: "When a symmetry holds classically yet fails upon path-integral quantization (chiral anomaly), it drives real phenomena like neutral pion decay and enforces anomaly cancellation across Standard Model fermion generations.", hi: "जब कोई सममिति शास्त्रीय स्तर पर मान्य हो पर क्वांटम करने पर टूट जाए, तो उसे क्वांटम विसंगति कहते हैं—यही मानक मॉडल के कण-संतुलन की रक्षा करती है।" } }
        ]
      }
    }
  },

  mathematics: {
    lexicon: [
      { term: "Isomorphism (तुल्याकारिता)", def: { en: "A structure-preserving bijection between two mathematical systems showing they are the exact same abstract architecture dressed in different notation.", hi: "दो गणितीय तंत्रों के बीच ऐसा संरचना-संरक्षक संबंध जो सिद्ध करे कि दोनों मूलतः एक ही संरचना के दो रूप हैं।" } },
      { term: "Antya-saṃskāra (अंत्य-संस्कार)", def: { en: "Kerala School asymptotic rational remainder added to truncated infinite series for π/4 to accelerate convergence dramatically.", hi: "केरल गणित संप्रदाय द्वारा π/4 की अनंत श्रेणी के अंत में जोड़ा गया त्रुटि-सुधार पद जो अभिसरण को अत्यंत तेज़ कर देता है।" } },
      { term: "Incompleteness (अपूर्णता)", def: { en: "Gödel's theorem proving no consistent axiomatic system strong enough for arithmetic can prove every true arithmetic statement inside itself.", hi: "गोडेल का प्रमेय कि अंकगणित जितना समृद्ध कोई भी सुसंगत तंत्र अपने भीतर के सभी सत्य कथनों को सिद्ध नहीं कर सकता।" } },
      { term: "Manifold (मैनिफोल्ड)", def: { en: "A topological space that looks flat like Euclidean space up close yet curves globally (sphere, torus, 4D spacetime).", hi: "ऐसी समष्टि जो सूक्ष्म स्तर पर सपाट यूक्लिडियन दिखे किंतु समग्र रूप से वक्र हो (जैसे गोला या ४-आयामी दिक्-काल)।" } }
    ],
    sources: [
      "Mādhava of Saṅgamagrāma & Jyeṣṭhadeva — Yuktibhāṣā (1530 CE)",
      "Kurt Gödel — Über formal unentscheidbare Sätze (1931)",
      "Évariste Galois — Group Theory & Solvability (1832)",
      "Bernhard Riemann — Über die Anzahl der Primzahlen (1859)",
      "Grigori Perelman — Ricci Flow & Poincaré Conjecture (2002–2003)"
    ],
    frontier: {
      en: "The Riemann Hypothesis & P vs. NP: Do all non-trivial zeros of the Riemann zeta function ζ(s) lie strictly on the critical line Re(s) = 1/2—governing the exact distribution of prime numbers? And can verifying a proof quickly ever guarantee finding it quickly (P = NP)?",
      hi: "रीमान परिकल्पना एवं P बनाम NP: क्या रीमान ज़ीटा फलन ζ(s) के सभी गैर-तुच्छ शून्य Re(s) = 1/2 रेखा पर स्थित हैं? और क्या किसी हल को तेज़ी से जाँच पाने का अर्थ उसे तेज़ी से खोज पाना भी होता है?"
    },
    levels: {
      student: {
        monograph: {
          en: "Mathematics is often mis-taught as memorizing mechanical recipes. Real mathematics is the art of seeing eternal structural necessity. When you prove infinitely many prime numbers exist using Euclid's three-line contradiction, you do not 'estimate' it—you hold certainty across all galaxies and all futures.\n\nNotice how each branch unlocks a distinct lens on reality: Geometry measures space and invariance; Algebra extracts abstract relationships independent of specific numbers; Calculus reads smooth instantaneous motion and accumulation; and Probability tames genuine uncertainty without surrendering rigor.",
          hi: "गणित को अक्सर केवल सूत्रों के रटने के रूप में पढ़ाया जाता है। वास्तविक गणित शाश्वत संरचनात्मक आवश्यकता को देखने की कला है। जब आप यूक्लिड के तर्क से सिद्ध करते हैं कि अभाज्य संख्याएँ अनंत हैं, तो यह केवल अनुमान नहीं बल्कि सभी काल और लोकों के लिए अटल सत्य होता है।\n\nप्रत्येक शाखा एक नया नेत्र खोलती है: ज्यामिति स्थान और अपरिवर्तनशीलता मापती है; बीजगणित अमूर्त संबंध निकालता है; कलन तात्कालिक गति पढ़ता है; और प्रायिकता अनिश्चितता को तर्क में बांधती है।"
        },
        extraPillars: [
          { title: { en: "3. Prime Numbers as Multiplicative Atoms", hi: "३. अभाज्य संख्याएँ: अंकगणित के परमाणु" }, body: { en: "The Fundamental Theorem of Arithmetic guarantees every positive integer factors uniquely into primes—forming the indestructible core behind modern RSA and elliptic-curve cryptography.", hi: "प्रत्येक धनात्मक पूर्णांक अभाज्य संख्याओं के अद्वितीय गुणनफल में टूटता है—यही गुण आधुनिक डिजिटल सुरक्षा का आधार है।" } },
          { title: { en: "4. Matrix Transformations & Linear Geometry", hi: "४. मैट्रिक्स रूपांतरण व रैखिक ज्यामिति" }, body: { en: "Matrices are not dead grids of numbers; they are active geometric operators that rotate, shear, stretch, and project high-dimensional worlds.", hi: "मैट्रिक्स केवल संख्याओं की सारणी नहीं, बल्कि बहु-आयामी समष्टि को घुमाने, खींचने और प्रक्षेपित करने वाले सक्रिय ज्यामितीय ऑपरेटर हैं।" } }
        ]
      },
      master: {
        monograph: {
          en: "At graduate depth, isolated branches fuse into single majestic symmetries. Galois realized why no general radical formula exists for quintic equations by mapping root permutations to solvable vs. non-solvable finite groups (A₅ is simple and non-abelian). Complex analysis reveals miraculous rigidity: differentiating a complex function once guarantees it is infinitely differentiable and analytic.\n\nHistorically, the Kerala School (Mādhava, Nīlakaṇṭha, Jyeṣṭhadeva) achieved one of humanity's finest mathematical breakthroughs between 1350 and 1550 CE. Seeking ultra-precise astronomical sine tables, they derived power series expansions for arctan(x), sin(x), and cos(x) alongside explicit asymptotic remainder formulas (Antya-saṃskāra) that compress π convergence from millions of terms to mere dozens.",
          hi: "स्नातकोत्तर स्तर पर गणित की अलग शाखाएँ भव्य सममितियों में एक हो जाती हैं। गैल्वॉ ने मूलों के क्रमचय को समूह सिद्धांत से जोड़कर सिद्ध किया कि पाँचवीं घात के सामान्य समीकरण का मूल-सूत्र क्यों नहीं हो सकता।\n\nऐतिहासिक रूप से केरल गणित संप्रदाय (माधव, नीलकंठ, ज्येष्ठदेव) ने १३५०–१५५० ई. में यूरोप से ढाई सौ वर्ष पहले arctan(x), sin(x), cos(x) की अनंत श्रेणियाँ और उनके अंत्य-संस्कार त्रुटि-सुधार पद सिद्ध कर ११ दशमलव स्थानों तक शुद्ध π प्राप्त किया।"
        },
        extraPillars: [
          { title: { en: "3. Fourier Decomposition of Signals", hi: "३. फूरियर अपघटन व तरंग विश्लेषण" }, body: { en: "Virtually any complex signal—voice, earthquake tremor, or quantum packet—decomposes cleanly into pure orthogonal sine frequencies revealing hidden harmonic structure.", hi: "ध्वनि, भूकंप या क्वांटम तरंग—कोई भी जटिल संकेत शुद्ध आवृत्ति तरंगों (Sine Harmonics) के योग में विभक्त हो जाता है।" } },
          { title: { en: "4. Non-Euclidean Curved Geometries", hi: "४. गैर-यूक्लिडियन वक्र ज्यामिति" }, body: { en: "Dropping Euclid's parallel postulate births spherical (positive curvature) and hyperbolic (negative curvature) geometries—the exact language Einstein needed for General Relativity.", hi: "समांतर अभिगृहीत छोड़ने पर गोलीय और अतिपरवलयिक ज्यामिति जन्म लेती हैं—जो सामान्य सापेक्षता की वास्तविक भाषा बनीं।" } }
        ]
      },
      phd: {
        monograph: {
          en: "Twentieth-century metamathematics shattered the dream of a single self-contained, complete axiomatic heaven. Gödel's First and Second Incompleteness Theorems encode formal proofs as arithmetic integers, constructing a self-referential sentence saying 'I am not provable in system T'—proving semantic mathematical truth strictly outruns mechanical provability.\n\nYet mathematics responded with soaring structural unification. Grothendieck reshaped algebraic geometry through Schemes and Topoi, while Category Theory replaced set membership with universal arrow/functorial relationships. Today, the Langlands Program weaves number theory, Galois representations, and harmonic analysis into a grand Rosetta Stone, hinting that deep truths across completely different mathematical universes are reflections of one underlying symmetry.",
          hi: "बीसवीं सदी के मेटा-गणित ने एक पूर्ण व स्व-प्रमाणित प्रणाली के स्वप्न को तोड़ दिया। गोडेल के प्रमेयों ने सिद्ध किया कि गणितीय सत्य सदैव यांत्रिक सिद्धता (Provability) से व्यापक होता है।\n\nफिर भी आधुनिक गणित ने अद्वितीय एकीकरण साधा। ग्रोथेंडिक के टोपोई और कैटेगरी थ्योरी ने तत्वों के बजाय संबंध-तीरों (Morphisms) को आधार बनाया। लैंगलैंड्स प्रोग्राम संख्या सिद्धांत और हार्मोनिक विश्लेषण के बीच भव्य 'रोज़ेटा स्टोन' पुल तैयार कर रहा है।"
        },
        extraPillars: [
          { title: { en: "3. Random Matrix Theory & Zeta Zeros", hi: "३. रैंडम मैट्रिक्स व ज़ीटा शून्यों की गूँज" }, body: { en: "Hugh Montgomery and Freeman Dyson discovered spacings between zeros of ζ(s) follow the exact same eigenvalue repulsion statistics (GUE) as heavy chaotic quantum nuclei.", hi: "अभाज्य संख्याओं से जुड़े रीमान ज़ीटा शून्यों की दूरी भारी क्वांटम नाभिकों के ऊर्जा-स्तरों जैसी सांख्यिकीय समानता दर्शाती है।" } },
          { title: { en: "4. Homotopy Type Theory (Univalent Foundations)", hi: "४. होमोटोपी टाइप थ्योरी व कंप्यूटर प्रमाण" }, body: { en: "By identifying mathematical types with topological spaces and equality proofs with continuous paths, HoTT bridges formal proof assistants (Lean/Coq) with geometric intuition.", hi: "HoTT गणितीय प्रकारों को टोपोलॉजिकल समष्टि और समानता प्रमाणों को सतत पथ मानकर औपचारिक कंप्यूटर सत्यापन को ज्यामिति से जोड़ता है।" } }
        ]
      }
    }
  },

  chemistry: {
    lexicon: [
      { term: "Chirality (काइरैलिटी)", def: { en: "Geometric handedness where a molecule and its mirror image cannot be superimposed—crucial in drug action and DNA/protein architecture.", hi: "आणविक दर्पण-विषमता जिसमें अणु और उसका प्रतिबिंब एक-दूसरे पर अध्यारोपित नहीं हो सकते।" } },
      { term: "Gibbs Energy (गिब्स ऊर्जा)", def: { en: "ΔG = ΔH − TΔS combines enthalpy heat and entropy disorder to determine chemical spontaneity at constant temperature and pressure.", hi: "स्थिर ताप व दाब पर किसी रासायनिक अभिक्रिया की स्वतः दिशा तय करने वाली ऊर्जा राशि ΔG = ΔH − TΔS।" } },
      { term: "Conical Intersection (शंकु-प्रतिच्छेदन)", def: { en: "Degenerate crossing point between electronic energy surfaces enabling ultrafast radiationless transitions in photochemistry.", hi: "दो इलेक्ट्रॉनिक ऊर्जा सतहों का मिलन बिंदु जो फेम्टोसेकंड प्रकाश-रासायनिक क्षय संभव बनाता है।" } },
      { term: "HOMO / LUMO", def: { en: "Highest Occupied and Lowest Unoccupied Molecular Orbitals—the frontier electronic edges governing nearly all organic chemical reactivity.", hi: "अधिकतम भरा और न्यूनतम खाली आणविक कक्षक, जो अधिकांश रासायनिक अभिक्रियाओं को नियंत्रित करते हैं।" } }
    ],
    sources: [
      "Linus Pauling — The Nature of the Chemical Bond (1939)",
      "R. B. Woodward & Roald Hoffmann — Conservation of Orbital Symmetry",
      "Walter Kohn & Lu Jeu Sham — Self-Consistent DFT Equations (1965)",
      "Omar Yaghi — Reticular Chemistry & Metal-Organic Frameworks"
    ],
    frontier: {
      en: "The Prebiotic Homochirality Enigma: Laboratory soups easily generate equal 50/50 racemic mixtures of left- and right-handed amino acids, yet every known organism on Earth runs exclusively on L-amino acids and D-sugars. How did an early planet break mirror symmetry cleanly enough to bootstrap life?",
      hi: "पूर्व-जैविक समकाइरलता का रहस्य: प्रयोगशाला में अमीनो अम्ल ५०/५० मिश्रित रूप में बनते हैं, किंतु पृथ्वी पर संपूर्ण जीवन केवल L-अमीनो अम्ल और D-शर्करा से चलता है। आरंभिक पृथ्वी ने यह दर्पण सममिति कैसे तोड़ी?"
    },
    levels: {
      student: {
        monograph: {
          en: "Chemistry sits at the dramatic hinge connecting invisible quantum wavefunctions to every touchable thing—breathable oxygen, steel bridges, ink, fragrances, and living neurons. All of this bewildering diversity grows out of just ~90 naturally occurring atoms arranging outer valence electrons to lower total energy.\n\nWatch water carefully to see chemistry's elegance: oxygen pulls shared electrons slightly harder than hydrogen, making water bent and polar. That tiny charge imbalance births hydrogen bonding—causing ice to float, oceans to buffer Earth's climate, and proteins to fold cleanly inside cells.",
          hi: "रसायन विज्ञान अदृश्य क्वांटम तरंगों और स्पर्श योग्य जगत के बीच का सेतु है। ऑक्सीजन, इस्पात, सुगंध और जीवित न्यूरॉन—सब कुछ लगभग ९० प्राकृतिक तत्वों के संयोजी इलेक्ट्रॉनों की साझेदारी से निर्मित है।\n\nजल के एक छोटे अणु में ही अद्भुत कौशल दिखता है: ध्रुवीयता से बने हाइड्रोजन बंध बर्फ को पानी पर तैराते हैं, महासागरों में ऊष्मा संचित करते हैं और कोशिकाओं के भीतर प्रोटीन को सही आकार देते हैं।"
        },
        extraPillars: [
          { title: { en: "3. Acid–Base Buffers in Living Blood", hi: "३. रक्त का अम्ल-क्षार बफर संतुलन" }, body: { en: "Carbonic acid–bicarbonate equilibria hold human blood strictly between pH 7.35 and 7.45—just a 0.4 shift disables critical metabolic enzymes.", hi: "कार्बोनिक अम्ल-बाइकार्बोनेट बफर मानव रक्त का pH ७.३५–७.४५ के बीच अत्यंत सूक्ष्म सीमा में स्थिर रखता है।" } },
          { title: { en: "4. Redox Electron Chains & Batteries", hi: "४. रेडॉक्स श्रृंखला व ऊर्जा संचयन" }, body: { en: "Every combustion fire, fuel cell, lithium-ion battery, and mitochondrial respiration cascade runs by ferrying electrons downhill from electron donors to acceptors.", hi: "अग्नि, लिथियम बैटरी और कोशिकीय श्वसन सभी इलेक्ट्रॉनों के प्रवाहित स्थानांतरण (Redox) से ऊर्जा उत्पन्न करते हैं।" } }
        ]
      },
      master: {
        monograph: {
          en: "At graduate depth, ball-and-stick drawings dissolve into delocalized probability clouds. Molecular Orbital Theory shows bonding happens when atomic wavefunctions overlap constructively in phase, lowering kinetic confinement energy; antibonding orbitals cancel in phase with a nodal plane between nuclei. Woodward and Hoffmann demonstrated that orbital phase symmetry alone predicts whether pericyclic rings snap open or close under heat versus ultraviolet light.\n\nStereochemistry adds a profound spatial truth: biological receptors are chiral hands, so one drug enantiomer can save a life while its exact mirror twin binds an off-target channel with dangerous toxicity.",
          hi: "स्नातकोत्तर स्तर पर लकड़ी-गेंद के मॉडल विस्थानीकृत इलेक्ट्रॉन बादलों में बदल जाते हैं। आणविक कक्षक सिद्धांत दर्शाता है कि जब तरंग-फलन समान कला में अतिव्यापित होते हैं तो आबंधन बनता है और ऊर्जा घटती है।\n\nत्रिविम रसायन (Stereochemistry) दिखाता है कि जैविक ग्राही काइरल हैं—अतः किसी औषधि का एक दर्पण-रूप जीवन बचा सकता है जबकि उसका दूसरा रूप हानिकारक सिद्ध हो सकता है।"
        },
        extraPillars: [
          { title: { en: "3. Marcus Electron Transfer Theory", hi: "३. मार्कस इलेक्ट्रॉन स्थानांतरण सिद्धांत" }, body: { en: "Rudolph Marcus proved reaction speed can paradoxically slow down in the 'inverted region' when driving force grows too massive relative to solvent reorganization energy.", hi: "अति-उच्च ऊर्जा अंतर होने पर भी मार्कस के 'उल्टे क्षेत्र' में इलेक्ट्रॉन स्थानांतरण की गति आश्चर्यजनक रूप से धीमी पड़ सकती है।" } },
          { title: { en: "4. Supramolecular Self-Assembly", hi: "४. सुप्रामॉलिक्यूलर स्व-संयोजन" }, body: { en: "Weak non-covalent forces (π–π stacking, H-bonds, hydrophobic collapse) guide molecules to assemble spontaneously into lipid membranes, capsids, and synthetic nanomachines.", hi: "दुर्बल गैर-सहसंयोजक बल अणुओं को स्वतः झिल्लियों और आणविक संरचनाओं में संयोजित होने के लिए प्रेरित करते हैं।" } }
        ]
      },
      phd: {
        monograph: {
          en: "Exact multi-electron wavefunctions become astronomically expensive past a few dozen electrons, making Density Functional Theory (DFT) the indispensable workhorse of modern computational chemistry and materials science. By mapping ground-state properties directly onto three-dimensional electron density ρ(r), chemists screen thousands of nitrogen-fixation catalysts, solid-state battery electrolytes, and MOF sorbents before touching a flask.\n\nMeanwhile, ultrafast attosecond and femtosecond pump-probe spectroscopy now captures real-time electronic coherence migrating across chemical bonds as molecules cross conical intersections—witnessing the quantum birth and death of bonds directly.",
          hi: "कुछ दर्जन इलेक्ट्रॉनों के बाद सटीक तरंग-फलन गणना असंभव हो जाती है; अतः घनत्व कार्यात्मक सिद्धांत (DFT) आधुनिक रसायन का मुख्य स्तंभ है। यह संपूर्ण ऊर्जा को ३D इलेक्ट्रॉन घनत्व ρ(r) से जोड़कर नए उत्प्रेरकों और बैटरी पदार्थों की खोज संभव बनाता है।\n\nफेम्टोसेकंड लेज़र स्पेक्ट्रोस्कोपी अब रासायनिक बंधों के बनने और टूटने की वास्तविक समय गति को प्रत्यक्ष रिकॉर्ड करती है।"
        },
        extraPillars: [
          { title: { en: "3. Soai Autocatalytic Symmetry Breaking", hi: "३. सोआई स्व-उत्प्रेरक सममिति भंग" }, body: { en: "The Soai reaction amplifies a microscopic 0.00005% enantiomeric imbalance to >99.5% homochiral purity through nonlinear positive feedback—a leading chemical blueprint for prebiotic homochirality.", hi: "सोआई अभिक्रिया सूक्ष्मतम काइरल असंतुलन को गैर-रैखिक स्व-उत्प्रेरण द्वारा ९९.५% शुद्धता तक बढ़ा देती है।" } },
          { title: { en: "4. Non-Covalent Dispersion & Solvent Quantum Effects", hi: "४. परिक्षेपण बल व विलायक क्वांटम प्रभाव" }, body: { en: "Accurate DFT prediction of soft pharmaceuticals and enzymes demands explicit dispersion corrections and nuclear quantum tunneling treatment for proton transfers.", hi: "जैव-अणुओं और एंजाइमों के सटीक मॉडल हेतु प्रोटॉन टनलिंग और परिक्षेपण संशोधन अनिवार्य होते हैं।" } }
        ]
      }
    }
  },

  biology: {
    lexicon: [
      { term: "Chemiosmosis (रसायन-परासरण)", def: { en: "Peter Mitchell's discovery that cells harness transmembrane proton (H⁺) gradients to mechanically spin ATP synthase.", hi: "पीटर मिशेल की खोज कि कोशिकाएँ झिल्ली के पार प्रोटॉन (H⁺) प्रवणता से ATP सिन्थेज़ टरबाइन चलाती हैं।" } },
      { term: "Epigenetics (एपिजेनेटिक्स)", def: { en: "Heritable or durable shifts in gene expression (methylation, histone tags) that alter cell identity without changing DNA base sequence.", hi: "DNA क्रम बदले बिना मिथाइलेशन और हिस्टोन संशोधनों द्वारा जीन अभिव्यक्ति का नियंत्रण।" } },
      { term: "LLPS (द्रव-चरण पृथक्करण)", def: { en: "Self-organization of disordered proteins and RNA into dynamic membraneless droplets concentrating reactions inside living cells.", hi: "असंरचित प्रोटीन व RNA का बिना झिल्ली वाली गतिशील बूंदों के रूप में कोशिका के भीतर संघनन।" } },
      { term: "LUCA", def: { en: "Last Universal Common Ancestor (~4.2 Gya): shared root from which bacteria, archaea, and all complex eukaryotic life diverged.", hi: "अंतिम सार्वभौमिक पूर्वज (~४.२ अरब वर्ष पूर्व) जिससे पृथ्वी का समस्त जीवन विकसित हुआ।" } }
    ],
    sources: [
      "Peter Mitchell — Chemiosmotic Coupling (1961)",
      "W. D. Hamilton — The Genetical Evolution of Social Behaviour (1964)",
      "Nick Lane — The Vital Question (2015)",
      "Conrad Waddington — The Epigenetic Landscape (1957)"
    ],
    frontier: {
      en: "The Abiogenesis Threshold: How exactly did inorganic alkaline hydrothermal mineral pores transition across the threshold into self-maintaining, error-correcting, genetically coded life capable of Darwinian open-ended evolution?",
      hi: "जीवन-उत्पत्ति की सीमा: गहरे समुद्र के अकार्बनिक तापीय छिद्रों से स्व-संरक्षक, त्रुटि-सुधारक और आनुवंशिक कोड युक्त सजीव कोशिका की छलांग ठीक किस भौतिक चरण में घटी?"
    },
    levels: {
      student: {
        monograph: {
          en: "Every living cell is a breathtaking microscopic metropolis operating far from equilibrium. Stretched inside each microscopic nucleus sits nearly two meters of tightly wound DNA encoding thousands of protein recipes. Ribosomes read messenger RNA copies at ~20 amino acids per second, folding linear strings into precision molecular hinges, pumps, filaments, and optical sensors.\n\nCrucially, evolution works as an unguided tinkerer rather than an engineer drawing fresh blueprints. It modifies existing structures—turning fish gill arches into mammal jawbones, light-sensitive skin patches into lens-focusing eyes, and engulfed free-living bacteria into the mitochondria powering every thought inside your brain.",
          hi: "प्रत्येक जीवित कोशिका एक सूक्ष्म महानगर है। एक नन्हे केंद्रक के भीतर लगभग दो मीटर लंबा DNA सघन रूप से लिपटा रहता है। राइबोसोम mRNA को पढ़कर प्रति सेकंड लगभग २० अमीनो अम्ल जोड़ते हुए प्रोटीन मशीनें निर्मित करते हैं।\n\nविकासवाद किसी नए ब्लूप्रिंट के बजाय पुरानी संरचनाओं को रूपांतरित करता है—मछली के गलफड़ों से जबड़े की हड्डी, प्रकाश-संवेदी त्वचा से जटिल आँखें, और आदिम बैक्टीरिया से आपके मस्तिष्क को ऊर्जा देने वाले माइटोकॉन्ड्रिया बने।"
        },
        extraPillars: [
          { title: { en: "3. Homeostasis & Negative Feedback", hi: "३. समस्थिति व नकारात्मक फीडबैक" }, body: { en: "Temperature, glucose, pH, and blood osmolarity stay inside narrow life-compatible bands through layered hormonal and neural feedback loops.", hi: "तापमान, शर्करा और pH हार्मोनल व तंत्रिका फीडबैक चक्रों द्वारा जीवन-अनुकूल सीमा में स्थिर रखे जाते हैं।" } },
          { title: { en: "4. Symbiosis & Microbiome Partnership", hi: "४. सहजीवन व सूक्ष्मजीव तंत्र" }, body: { en: "Humans are holobionts: trillions of gut microbes synthesize vitamins, train immune tolerance, and emit neurotransmitters communicating upward along the vagus nerve.", hi: "मानव शरीर अकेला नहीं, बल्कि अरबों लाभकारी आंत सूक्ष्मजीवों का सहजीवी तंत्र है जो प्रतिरक्षा और मस्तिष्क रसायन को प्रभावित करता है।" } }
        ]
      },
      master: {
        monograph: {
          en: "Genetics explains the parts list; epigenetics and systems biology explain the symphony. Every neuron and skin cell carries nearly identical DNA, yet transcription-factor networks and 3D chromatin loops lock them into completely different attractor fates across Waddington's epigenetic landscape.\n\nAt the evolutionary level, cooperation emerges mathematically—not by wishful sentiment. Kin selection (Hamilton's rule), direct/indirect reciprocity, and multi-level selection stabilize altruism whenever shared genetic interest or repeated reputation outweighs short-term defection.",
          hi: "आनुवंशिकी केवल घटकों की सूची है; एपिजेनेटिक्स और प्रणाली-जीवविज्ञान उसका संगीत रचते हैं। न्यूरॉन और त्वचा कोशिका में लगभग समान DNA होता है, पर 3D क्रोमैटिन संरचना और नियामक नेटवर्क उन्हें भिन्न रूप देते हैं।\n\nविकासवाद में सहयोग भी गणितीय नियमों (हैमिल्टन नियम, पारस्परिकता) से उभरता है, जब दीर्घकालिक साझा लाभ तात्कालिक स्वार्थ से अधिक हो।"
        },
        extraPillars: [
          { title: { en: "3. Gene Regulatory Networks & Morphogens", hi: "३. जीन नेटवर्क व आकृति-निर्माण" }, body: { en: "Turing reaction-diffusion gradients and Hox gene cascades transform a single spherical fertilized egg into bilaterally symmetric limbs, eyes, and cortical layers.", hi: "ट्यूरिंग अभिक्रिया-प्रसरण प्रवणता और हॉक्स जीन एक गोल निषेचित अंडे को हाथ, आँख और मस्तिष्क की जटिल संरचना में ढाल देते हैं।" } },
          { title: { en: "4. CRISPR Adaptive Bacterial Immunity", hi: "४. CRISPR जीवाणु प्रतिरक्षा स्मृति" }, body: { en: "Long before biotech editing, bacteria recorded fragments of invading viral DNA inside CRISPR loci—passing targeted genetic defense memories directly to offspring.", hi: "बायोटेक से करोड़ों वर्ष पहले बैक्टीरिया हमलावर वायरसों के DNA अंश अपने CRISPR खंडों में सुरक्षित रखकर अगली पीढ़ी को देते थे।" } }
        ]
      },
      phd: {
        monograph: {
          en: "Contemporary biophysics views living matter through two radical lenses: bioenergetics and soft condensed matter. Rather than viewing DNA as the lone prime mover, Lane and Martin demonstrate that natural proton-motive pH gradients across iron-sulfur chimneys could power carbon fixation prior to true enzymes—making transmembrane energy flow foundational to life's origin.\n\nInside eukaryotic cells, liquid–liquid phase separation (LLPS) dynamically builds membraneless organelles (nucleoli, stress granules, signaling hubs) that assemble and dissolve in seconds via multivalent weak interactions—while whole-brain connectomics and multi-electrode recordings trace how billions of biophysical Hodgkin-Huxley spikes condense into perception and agency.",
          hi: "आधुनिक जैव-भौतिकी जीवन को ऊर्जा-प्रवाह और कोमल संघनित पदार्थ के चश्मे से देखती है। तापीय झरनों के प्राकृतिक pH-अंतर ने संभवतः एंजाइमों से पहले ही कार्बन स्थिरीकरण को ऊर्जा दी थी।\n\nकोशिका के भीतर द्रव-चरण पृथक्करण (LLPS) सेकंडों में बिना झिल्ली वाले गतिशील अंगक बनाता है, और कनेक्टोमिक्स अध्ययन दर्शाते हैं कि अरबों विद्युत आवेग कैसे अनुभूति और निर्णय में संगठित होते हैं।"
        },
        extraPillars: [
          { title: { en: "3. Bioelectric Patterning & Regeneration", hi: "३. जैव-विद्युत मानचित्र व पुनर्जनन" }, body: { en: "Ion-channel voltage gradients across non-neural tissues encode global anatomical target states, enabling remarkable regeneration experiments in planaria and amphibians.", hi: "ऊतकों के बीच वोल्टेज प्रवणता शरीर के अंगों का लक्ष्य-आकार संजोती है, जो पुनर्जनन में केंद्रीय भूमिका निभाती है।" } },
          { title: { en: "4. Error-Catastrophe & Eigen's Quasispecies", hi: "४. आइगेन का त्रुटि-विपदा नियम" }, body: { en: "Manfred Eigen proved genome length cannot exceed the inverse mutation rate without collapsing into noise—explaining why proofreading enzymes and sexual recombination evolved.", hi: "उत्परिवर्तन दर की सीमा से लंबा जीनोम त्रुटि-विपदा में ढह जाता है; इसी कारण प्रूफरीडिंग एंजाइमों का विकास हुआ।" } }
        ]
      }
    }
  }
};
