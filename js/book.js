    /**
     * ========================================================================
     * Interactive 3D Pop-Up Book Controller
     * Organized into clearly commented blocks:
     *   1. DOM References & State
     *   2. Ambient Dust Motes Generator
     *   3. Progress Dots Builder
     *   4. Core Book Render & Pop-Up Activation
     *   5. Navigation (Click, Buttons, Keyboard)
     *   6. Mobile Touch Swipe Gestures
     *   7. Desktop Mouse-Move Parallax Tilt
     * ========================================================================
     */
    (function () {
      /* ----------------------------------------------------------------------
         BLOCK 1: DOM References & State
         ---------------------------------------------------------------------- */
      let activeLanguage = 'fil';
      const interfaceText = {
        en: {
          chooseLanguage: 'Choose language',
          desktopHint: 'Turn pages or use arrow keys to explore all 14 characters',
          mobileHint: 'Swipe or tap the buttons to turn pages',
          previous: 'Prev', previousAria: 'Previous page',
          next: 'Next', nextAria: 'Next page',
          progress: 'Book progress', cover: 'Cover',
          introduction: 'Introduction',
          analysis: 'Marxist Analysis', backCover: 'Back Cover',
          character: 'Character', themes: 'Themes',
          famousLine: 'Quotation from the book',
          coverKicker: 'Interactive character book',
          openBook: 'Click to open the book',
          closing: 'The End',
          portraitAltFirst: 'Portrait of', portraitAltSecond: 'Second portrait of',
          showFirstPortrait: 'Show the first portrait state for',
          showSecondPortrait: 'Show the second portrait state for'
        },
        fil: {
          chooseLanguage: 'Pumili ng wika',
          desktopHint: 'Magpalit ng mga pahina o gamitin ang mga arrow key upang tuklasin ang 14 na tauhan',
          mobileHint: 'Mag-swipe o pindutin ang mga button upang magpalit ng pahina',
          previous: 'Nakaraan', previousAria: 'Nakaraang pahina',
          next: 'Susunod', nextAria: 'Susunod na pahina',
          progress: 'Pag-usad ng aklat', cover: 'Pabalat',
          introduction: 'Panimula',
          analysis: 'Pagsusuring Marxista', backCover: 'Likod na pabalat',
          character: 'Tauhan', themes: 'Mga tema',
          famousLine: 'Sipi mula sa aklat',
          coverKicker: 'Interaktibong aklat ng mga tauhan',
          openBook: 'Pindutin upang buksan ang aklat',
          closing: 'Wakas',
          portraitAltFirst: 'Larawan ni', portraitAltSecond: 'Ikalawang larawan ni',
          showFirstPortrait: 'Ipakita ang unang larawan ni',
          showSecondPortrait: 'Ipakita ang ikalawang larawan ni'
        }
      };
      const escapeHtml = (value) => String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
      const localizedText = (en, fil) => `<span data-en="${escapeHtml(en)}" data-fil="${escapeHtml(fil)}">${escapeHtml(en)}</span>`;

      const characters = [
        { name: 'Crisóstomo Ibarra', role: { en: 'The reformer', fil: 'Ang repormista' }, bio: { en: 'He is a wealthy, educated, and idealistic young man who returns from Europe to build a school and reform the system through peaceful means.', fil: 'Siya ay isang mayaman, edukado, at idealistikong binata na bumalik mula sa Europa upang magtayo ng paaralan at baguhin ang sistema sa pamamagitan ng mapayapang paraan.' }, theme: { en: 'Education, reform, and justice', fil: 'Edukasyon, reporma, at katarungan' } },
        { name: 'María Clara', role: { en: "Ibarra's fiancée", fil: 'Kasintahan ni Ibarra' }, bio: { en: 'She is the beautiful, modest, and loyal sweetheart of Ibarra who symbolizes the traditional Filipina caught between love and obedience to the church and family.', fil: 'Siya ang maganda, mahinhin, at tapat na kasintahan ni Ibarra na sumisimbolo sa dalagang Pilipina na naiipit sa pag-ibig at pagsunod sa simbahan at pamilya.' }, theme: { en: 'Identity, love, and constrained choice', fil: 'Pagkakakilanlan, pag-ibig, at limitadong pagpili' } },
        { name: 'Elías', role: { en: 'The boatman', fil: 'Ang bangkero' }, bio: { en: 'He is a mysterious boatman and fugitive who seeks true freedom and justice for oppressed Filipinos, even through revolution.', fil: 'Siya ay isang misteryosong bangkero at takas na naghahangad ng tunay na kalayaan at hustisya para sa mga inaaping Pilipino, kahit sa pamamagitan ng rebolusyon.' }, theme: { en: 'Solidarity and social injustice', fil: 'Pakikiisa at kawalang-katarungang panlipunan' } },
        { name: 'Padre Dámaso', role: { en: 'The former parish priest', fil: 'Ang dating kura paroko' }, bio: { en: 'He is an arrogant, cruel, and greedy Franciscan friar who represents the abuse of church power and is the biological father of María Clara.', fil: 'Siya ay isang mapagmataas, malupit, at ganid na prayleng Pransiskano na kumakatawan sa pang-aabuso ng kapangyarihan ng simbahan at tunay na ama ni María Clara.' }, theme: { en: 'Clerical power and abuse', fil: 'Kapangyarihan ng klero at pang-aabuso' } },
        { name: 'Padre Salví', role: { en: 'The parish priest', fil: 'Ang kura paroko' }, bio: { en: 'He is the secretly lustful, cunning, and hypocritical new parish priest of San Diego who harbors an obsession for María Clara.', fil: 'Siya ang lihim na mapagnasa, tuso, at mapagpaimbabaw na bagong kura ng San Diego na may lihim na pagnanasa kay María Clara.' }, theme: { en: 'Hypocrisy and control', fil: 'Pagkukunwari at pagkontrol' } },
        { name: 'Kapitán Tiago', role: { en: 'A wealthy host and patron', fil: 'Isang mayamang punong-abala at patron' }, bio: { en: 'He is a wealthy merchant who blindly obeys the friars and Spanish authorities to maintain his social status and wealth.', fil: 'Siya ay isang mayamang mangangalakal na sunud-sunuran sa mga prayle at pamahalaang Kastila upang mapanatili ang kanyang estado at yaman.' }, theme: { en: 'Status and accommodation', fil: 'Katayuan at pakikisama' } },
        { name: 'Pilosopo Tasyo', role: { en: 'The town philosopher', fil: 'Ang pilosopo ng bayan' }, bio: { en: 'He is a wise old man labeled as a lunatic by the ignorant because of his deep and progressive views on society and religion.', fil: 'Siya ay isang matalinong matanda na tinatawag na baliw ng mga mangmang dahil sa kanyang malalim at progresibong pananaw sa lipunan at relihiyon.' }, theme: { en: 'Knowledge and social criticism', fil: 'Kaalaman at panlipunang pagpuna' } },
        { name: 'Sisa', role: { en: 'Basilio and Crispín’s mother', fil: 'Ina nina Basilio at Crispín' }, bio: { en: 'She is a loving yet oppressed and helpless mother who loses her sanity due to her husband\'s cruelty and the disappearance of her sons.', fil: 'Siya ay isang mapagmahal ngunit api at mahinang ina na nabaliw dahil sa kalupitan ng kanyang asawa at pagkawala ng kanyang mga anak.' }, theme: { en: 'Family and the cost of abuse', fil: 'Pamilya at pinsala ng pang-aabuso' } },
        { name: 'Basilio', role: { en: 'Sisa’s elder son', fil: 'Nakatatandang anak ni Sisa' }, bio: { en: 'He is the brave and responsible eldest son of Sisa who works as a sacristan and strives to lift his family out of poverty.', fil: 'Siya ang matapang at responsableng panganay na anak ni Sisa na pilit nagtatrabaho bilang sakristan at nagsisikap upang maiahon ang pamilya sa kahirapan.' }, theme: { en: 'Survival and childhood', fil: 'Pagkaligtas at kamusmusan' } },
        { name: 'Crispín', role: { en: 'Sisa’s younger son', fil: 'Nakababatang anak ni Sisa' }, bio: { en: 'He is the innocent and young son of Sisa who becomes a victim of false accusations of theft and the brutality of the head sacristan.', fil: 'Siya ang inosente at batang anak ni Sisa na biktima ng maling paratang ng pagnanakaw at kalupitan ng sakristan mayor.' }, theme: { en: 'Innocence and institutional violence', fil: 'Kawalang-malay at karahasang institusyonal' } },
        { name: 'Doña Victorina', role: { en: 'Don Tiburcio’s wife', fil: 'Asawa ni Don Tiburcio' }, bio: { en: 'She is a pretentious, social-climbing Filipina who is ashamed of her own race and desperately tries to act Spanish.', fil: 'Siya ay isang mapagpanggap at sosyalera na Pilipinang ikinakahiya ang sariling lahi at pilit nag-aastang Espanyola.' }, theme: { en: 'Class, identity, and mimicry', fil: 'Uri, pagkakakilanlan, at paggaya' } },
        { name: 'Don Tiburcio', role: { en: 'A self-styled doctor', fil: 'Nagpapanggap na doktor' }, bio: { en: 'He is a lame, timid, and fake Spanish doctor who is completely submissive to his domineering wife, Doña Victorina.', fil: 'Siya ay isang pilay, mahina, at pekeng doktor na Espanyol na sunud-sunuran sa kanyang mapang-aping asawang si Doña Victorina.' }, theme: { en: 'Pretension and social status', fil: 'Pagkukunwari at katayuan sa lipunan' } },
        { name: 'Alférez', role: { en: 'Civil Guard commander', fil: 'Pinuno ng Guardia Civil' }, bio: { en: 'He is the cruel and drunken head of the Guardia Civil who constantly clashes with the parish priest for power and with his own wife.', fil: 'Siya ang malupit at lasenggong pinuno ng Guardia Civil na palaging nakikipag-away sa kura para sa kapangyarihan at sa kanyang asawa.' }, theme: { en: 'Colonial authority and rivalry', fil: 'Kapangyarihang kolonyal at tunggalian' } },
        { name: 'Doña Consolación', role: { en: 'The Alférez’s wife', fil: 'Asawa ng Alférez' }, bio: { en: 'She is the cruel, vulgar, and arrogant wife of the Alférez who despises her Filipino heritage and is mocked as the “Muse of the Civil Guard.”', fil: 'Siya ang malupit, bastos, at mapagmataas na asawa ng Alférez na ikinakahiya ang pagiging Pilipina at tinatawag na “Musa ng mga Guardia Civil.”' }, theme: { en: 'Cruelty and power', fil: 'Kalupitan at kapangyarihan' } }
      ];

      // Bilingual fate summaries follow the character analysis reference document.
      const characterFates = {
        'Crisóstomo Ibarra': { en: 'Ibarra escapes his pursuers and is believed to have drowned, but the novel does not show his death; his whereabouts remain uncertain.', fil: 'Nakatakas si Ibarra sa mga humahabol sa kanya at ipinapalagay na nalunod siya, ngunit hindi ipinakikita ng nobela ang kanyang pagkamatay; nananatiling hindi tiyak ang kanyang kinaroroonan.' },
        'María Clara': { en: 'María Clara enters the Santa Clara convent. In the final scene, she is seen suffering and pleading for help, but she is ignored; the novel leaves her later fate unresolved.', fil: 'Pumasok si María Clara sa kumbento ng Santa Clara. Sa huling tagpo, nakita siyang nagdurusa at humihingi ng tulong, ngunit hindi siya pinakinggan; hindi nililinaw ng nobela ang sumunod na nangyari sa kanya.' },
        'Elías': { en: 'After helping Ibarra escape, Elías dies beside Basilio on Christmas Eve from his wounds and exhaustion.', fil: 'Matapos tulungang makatakas si Ibarra, namatay si Elías sa tabi ni Basilio sa Bisperas ng Pasko dahil sa mga sugat at panghihina.' },
        'Padre Dámaso': { en: 'He is ordered to serve as parish priest in a distant province. The next morning, he is found dead; the cause is uncertain.', fil: 'Inatasan siyang maglingkod bilang kura sa isang malayong lalawigan. Kinabukasan, natagpuan siyang patay; hindi tiyak ang sanhi.' },
        'Padre Salví': { en: 'Padre Salví is in Manila awaiting a higher church appointment. He preaches at Santa Clara and holds a senior position at its convent.', fil: 'Nasa Maynila si Padre Salví at naghihintay ng mas mataas na tungkulin sa simbahan. Nagsesermon siya sa Santa Clara at may mataas na katungkulan sa kumbento roon.' },
        'Kapitán Tiago': { en: 'After María Clara enters the convent, Kapitán Tiago becomes ill and despondent. He turns to opium and is nearly forgotten; the novel does not say that he recovers or dies.', fil: 'Matapos pumasok sa kumbento si María Clara, nagkasakit at nanghina si Kapitán Tiago. Nalulong siya sa opyo, naging halos limot na ng lahat, at hindi na binanggit na gumaling o namatay siya.' },
        'Pilosopo Tasyo': { en: 'After watching the prisoners taken away following the failed uprising, the ill Tasyo dies. He is found dead at home the next day.', fil: 'Matapos masaksihan ang pagdadala sa mga bilanggo kasunod ng bigong pag-aalsa, namatay ang maysakit na si Tasyo. Natagpuan siyang patay sa bahay kinabukasan.' },
        Sisa: { en: 'After recognizing Basilio again, Sisa dies in his arms on Christmas Eve.', fil: 'Matapos muling makilala si Basilio, namatay si Sisa sa kanyang mga bisig sa Bisperas ng Pasko.' },
        Basilio: { en: 'Basilio survives his injuries and reunites with his mother, but Sisa dies in his arms. The novel leaves him alive and orphaned.', fil: 'Nakaligtas si Basilio sa kanyang mga sugat at muli niyang nakasama ang kanyang ina, ngunit namatay si Sisa sa kanyang mga bisig. Sa pagtatapos, buhay si Basilio ngunit ulila.' },
        'Crispín': { en: 'Crispín is taken away by the head sacristan after being accused of theft. He is never seen again, and the novel does not directly show how he dies.', fil: 'Dinala si Crispín ng sakristan mayor matapos pagbintangang nagnakaw. Hindi na siya muling nakita; hindi tuwirang ipinakikita ng nobela kung paano siya namatay.' },
        'Doña Victorina': { en: 'Doña Victorina continues to imitate an Andalusian and takes charge of the carriage horses, while forcing Don Tiburcio to remain still.', fil: 'Patuloy na nag-aastang taga-Andalucía si Doña Victorina at siya na ang nangangasiwa sa mga kabayo ng kanilang karwahe, habang pinipilit si Don Tiburcio na huwag kumilos.' },
        'Don Tiburcio': { en: 'Don Tiburcio remains in hiding and rarely practices medicine. Doña Victorina insists that he stay still; the novel does not say what later happens to him.', fil: 'Nagtatago pa rin si Don Tiburcio at halos hindi na nagpapagamot. Ipinipilit ni Doña Victorina na huwag siyang kumilos; hindi sinasabi ng nobela kung ano ang sumunod na nangyari sa kanya.' },
        Alférez: { en: 'The Alférez returns to Spain after being promoted to lieutenant commander, leaving his wife in San Diego.', fil: 'Bumalik sa Espanya ang Alférez matapos siyang itaas sa ranggong tenyente-komandante, at iniwan niya sa San Diego ang kanyang asawa.' },
        'Doña Consolación': { en: 'The Alférez leaves her in San Diego. She turns more heavily to tobacco and drink and continues to be feared by young women, older women, and children.', fil: 'Iniwan siya ng Alférez sa San Diego. Pagkatapos, lalo siyang nagbisyo sa tabako at alak at patuloy na kinatatakutan ng mga dalaga, matatanda, at bata.' }
      };

      const introduction = {
        summary: {
          en: 'Ibarra returns from Europe to build a school and pursue peaceful reform. Friar and colonial abuses destroy his plans, frame him for rebellion, and force María Clara into a convent. Elías sacrifices himself so Ibarra can escape, leaving him awakened to the injustice of Spanish rule.',
          fil: 'Nagbalik si Ibarra mula Europa upang magtayo ng paaralan at magsulong ng mapayapang reporma. Dahil sa pang-aabuso ng mga prayle at opisyal, nasira ang kanyang mga pangarap, napagbintangan siyang rebelde, at napilitang pumasok sa kumbento si María Clara. Nagsakripisyo si Elías upang makatakas si Ibarra, na namulat sa kawalang-katarungan ng pamamahalang Kastila.'
        },
        guide: {
          en: 'Turn pages with the buttons, arrow keys, or a swipe. Tap a portrait to see its second image. Character fates and quotes appear on the facing page. Use the language switch above to read in English or Tagalog.',
          fil: 'Magpalit ng pahina gamit ang mga button, arrow key, o pag-swipe. Pindutin ang larawan ng tauhan upang makita ang ikalawang larawan. Nasa katapat na pahina ang sinapit at sipi tungkol sa tauhan. Gamitin ang switch sa itaas upang magbasa sa Tagalog o English.'
        }
      };

      const characterQuotes = {
        'Crisóstomo Ibarra': { fil: 'Hindi ako makikipaglaban sa gobyerno, ngunit ipagtatanggol ko ang bayan.', en: 'I will not fight the government, but I will defend the people.', chapter: { fil: 'Kabanata 61: Ang Barilan sa Lawa', en: 'Chapter 61: The Chase on the Lake' } },
        'María Clara': { fil: 'Ipinagpalit ko ang iyong mga liham para sa dalawang liham na isinulat ng aking ina.', en: 'I exchanged your letters for two letters written by my mother.', chapter: { fil: 'Kabanata 60: Ikakasal na si Maria Clara', en: 'Chapter 60: Maria Clara Weds' } },
        'Elías': { fil: 'Mamamatay akong hindi nakikita ang bukang-liwayway sa aking bayan...', en: 'I die without seeing the dawn brighten over my native land...', chapter: { fil: 'Kabanata 63: Ang Noche Buena', en: 'Chapter 63: Christmas Eve' } },
        'Padre Dámaso': { fil: 'Walang sinumang indiyo ang dapat maging mas matalino kaysa sa kura.', en: 'No native should be smarter than the parish priest.', chapter: { fil: 'Kabanata 3: Ang Hapunan', en: 'Chapter 3: The Dinner' } },
        'Padre Salví': { fil: 'Hindi ako makatulog nang maayos dahil sa mga alalahanin ng aking parokya.', en: 'I cannot sleep well because of the worries of my parish.', chapter: { fil: 'Kabanata 18: Mga Kaluluwang Naghihirap', en: 'Chapter 18: Souls in Torment' } },
        'Kapitán Tiago': { fil: 'Gawin natin ang nais ng kura; sila ang nakakaalam ng tama.', en: 'Let us do what the priest wishes; they know what is right.', chapter: { fil: 'Kabanata 6: Si Kapitan Tiago', en: 'Chapter 6: Captain Tiago' } },
        'Pilosopo Tasyo': { fil: 'Hindi ako sumusulat para sa henerasyong ito; sumusulat ako para sa ibang panahon.', en: 'I am not writing for this generation; I am writing for another age.', chapter: { fil: 'Kabanata 25: Sa Tahanan ng Pilosopo', en: 'Chapter 25: In the House of the Sage' } },
        'Sisa': { fil: 'Crispín! Basilio! Nasaan na ang mga anak ko?', en: 'Crispín! Basilio! Where are my children?', chapter: { fil: 'Kabanata 21: Ang Kasaysayan ng Isang Ina', en: 'Chapter 21: The Story of a Mother' } },
        'Basilio': { fil: 'Gusto ko pong magpastol ng mga baka at kalabaw ni Don Crisóstomo.', en: 'I want to tend the cattle and carabaos of Don Crisóstomo.', chapter: { fil: 'Kabanata 17: Si Basilio', en: 'Chapter 17: Basilio' } },
        'Crispín': { fil: 'Hindi po ako nagnakaw! Papatayin po nila ako sa palo!', en: 'I did not steal! They will beat me to death!', chapter: { fil: 'Kabanata 15: Ang mga Sakristan', en: 'Chapter 15: The Sacristans' } },
        'Doña Victorina': { fil: 'Isang insulto ang tawagin akong Indio; ako ay asawa ng isang Espanyol!', en: 'It is an insult to call me an Indio; I am the wife of a Spaniard!', chapter: { fil: 'Kabanata 42: Ang Mag-asawang De Espadaña', en: 'Chapter 42: The De Espadaña Couple' } },
        'Don Tiburcio': { fil: 'Kung hindi ako makakapaggamot dito, saan ako pupunta?', en: 'If I cannot practice medicine here, where will I go?', chapter: { fil: 'Kabanata 42: Ang Mag-asawang De Espadaña', en: 'Chapter 42: The De Espadaña Couple' } },
        'Alférez': { fil: 'Mga duwag ang mga prayle; nagtatago lang sila sa likod ng kanilang sutana!', en: 'The friars are cowards; they just hide behind their cassocks!', chapter: { fil: 'Kabanata 14: Si Tasio: Baliw o Pilosopo?', en: 'Chapter 14: Tasio: Lunatic or Sage?' } },
        'Doña Consolación': { fil: 'Kumanta ka, baliw, kung ayaw mong latiguhin kita!', en: 'Sing, you lunatic, if you don’t want me to whip you!', chapter: { fil: 'Kabanata 39: Si Doña Consolación', en: 'Chapter 39: Doña Consolación' } }
      };

      const marxAnalysis = {
        title: { en: 'Marxist Analysis of the Novel and Rizal’s Mindset', fil: 'Pagsusuring Marxista sa Nobela at Kaisipan ni Rizal' },
        body: {
          en: 'Through a Marxist lens, Noli Me Tangere exposes the stark class struggle between the ruling class—the friars and Spanish officials who control both material wealth and ideology (base and superstructure)—and the exploited proletariat and peasantry embodied by Sisa, Basilio, and Elías. However, Rizal’s mindset stems from his ilustrado or petty-bourgeois background: rather than fully endorsing a violent revolution of the masses (represented by Elías), the novel reflects his preference for peaceful reform and education (represented by Ibarra), highlighting the limitations of his class consciousness in dismantling systemic oppression.',
          fil: 'Sa lenteng Marxista, ipinapakita ng Noli Me Tangere ang matinding tunggalian ng uri sa pagitan ng mga naghaharing-uri—ang mga prayle at opisyal ng Espanya na kumokontrol sa yaman at ideolohiya (base at superstructure)—laban sa mga inaaping manggagawa at magsasaka tulad nina Sisa, Basilio, at Elías. Gayunpaman, ang kaisipan ni Rizal ay nagmumula sa kanyang pinagmulan bilang isang ilustrado o petty-bourgeois: sa halip na itaguyod ang isang bayolenteng rebolusyon ng masa (na kinakatawan ni Elías), ipinapakita ng nobela ang kanyang paniniwala sa reporma at edukasyon (na kinakatawan ni Ibarra), na siyang nagpapakita ng limitasyon ng kanyang makauring kamalayan sa paglutas ng sistematikong pang-aapi.'
        }
      };

      // Character artwork and markup helpers used to build every book sheet.
      const bookElement = document.getElementById('book');
      const portraitColors = ['#365b4e', '#9a694c', '#3d6474', '#6f493d', '#4d5d45', '#80643c', '#465a65'];
      const animatedPortraitSlugs = new Set([
        'crisostomo-ibarra', 'maria-clara', 'elias', 'padre-damaso',
        'padre-salvi', 'kapitan-tiago', 'pilosopo-tasyo', 'sisa', 'basilio', 'crispin', 'dona-victorina',
        'don-tiburcio', 'alferez', 'dona-consolacion'
      ]);
      const portrait = (character, index) => {
        const color = portraitColors[index % portraitColors.length];
        const slug = character.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        const fallback = (after) => {
          const fill = after ? '#627985' : color;
          const tear = after ? '<path d="M119 117 C112 129 110 134 119 139 C128 134 126 129 119 117 Z" fill="#bdeeff" stroke="#ffffff" stroke-width="2"/>' : '<circle cx="32" cy="62" r="5" fill="#ffffff" opacity=".85"/>';
          return `<svg class="portrait-fallback" viewBox="0 0 180 320" aria-hidden="true" style="display:none"><circle cx="90" cy="97" r="39" fill="${fill}"/><path d="M18 310 C22 222 44 166 90 166 C136 166 158 222 162 310 Z" fill="${fill}"/><path d="M44 310 L57 188 L90 222 L123 188 L136 310 Z" fill="#d7bd8c" opacity=".92"/>${tear}<path d="M18 150 Q39 136 55 150 T91 150 T127 150 T163 150" stroke="#ffffff" stroke-opacity=".6" stroke-width="3" fill="none"/></svg>`;
        };
        const face = (state, alt, isBack) => {
          const extension = animatedPortraitSlugs.has(slug) ? 'webp' : 'png';
          const imagePath = `assets/characters/${slug}/${isBack ? 'back' : 'front'}.${extension}`;
          return `<span class="portrait-face ${isBack ? 'portrait-face-back' : 'portrait-face-front'}" aria-hidden="${isBack}"><img class="portrait-image" data-src="${imagePath}" data-portrait-state="${isBack ? 'second' : 'first'}" data-character-name="${escapeHtml(character.name)}" alt="${escapeHtml(alt)}" decoding="async" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">${fallback(isBack)}</span>`;
        };
        const initialLabel = `${interfaceText.en.showSecondPortrait} ${character.name}`;
        return `<button type="button" class="portrait-card portrait-card-plain" data-character-card="${slug}" aria-pressed="false" aria-label="${escapeHtml(initialLabel)}"><span class="portrait-card-inner">${face('first', `Portrait of ${character.name}`, false)}${face('second', `Second portrait state of ${character.name}`, true)}</span></button>`;
      };
const infoFace = (character, index, spread) => {
        const quote = characterQuotes[character.name];
        const slug = character.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        return `<div class="face back paper-back bg-forest" data-spread="${spread}"><div class="page-inner" data-character-info="${slug}"><div><p class="font-title text-[10px] tracking-[0.25em] text-emerald-800/80 uppercase">${localizedText(`${interfaceText.en.character} ${String(index + 1).padStart(2, '0')}`, `${interfaceText.fil.character} ${String(index + 1).padStart(2, '0')}`)}</p><h3 class="font-title text-xl sm:text-2xl text-emerald-950 mt-1">${character.name}</h3><p class="font-title text-[10px] tracking-wide text-emerald-800/70 uppercase mt-1">${localizedText(character.role.en, character.role.fil)}</p><div class="h-0.5 w-12 bg-emerald-700/40 my-3 rounded"></div><p class="font-story character-bio text-base sm:text-lg leading-loose text-stone-700">${localizedText(character.bio.en, character.bio.fil)}</p><p class="font-story character-fate text-base sm:text-lg leading-loose text-stone-700" hidden>${localizedText(characterFates[character.name].en, characterFates[character.name].fil)}</p><p class="font-story character-theme italic text-sm sm:text-base leading-relaxed text-emerald-900/75 mt-3">${localizedText(`${interfaceText.en.themes}: ${character.theme.en}`, `${interfaceText.fil.themes}: ${character.theme.fil}`)}</p><div class="character-quote mt-3"><p class="font-title text-[10px] tracking-wide text-emerald-800/80">${localizedText('Quotation from the book', 'Sipi mula sa aklat')}</p><blockquote class="font-story character-quote-line italic text-emerald-900 mt-1">“${localizedText(quote.en, quote.fil)}”</blockquote><p class="font-story character-quote-chapter text-emerald-900/70 mt-1">${localizedText(quote.chapter.en, quote.chapter.fil)}</p></div></div><div class="flex items-center justify-between border-t border-emerald-900/15 pt-3"><span class="page-num text-emerald-900">${String(index * 2 + 1).padStart(2, '0')}</span><span class="text-[11px] text-emerald-900/60 font-story italic">${localizedText(character.role.en, character.role.fil)}</span></div></div></div>`;
      };
      const analysisFace = (spread) => `<div class="face back paper-back bg-forest" data-spread="${spread}"><div class="page-inner"><div><h3 class="analysis-title font-title text-xl sm:text-2xl text-emerald-950 mt-1">${localizedText(marxAnalysis.title.en, marxAnalysis.title.fil)}</h3><div class="h-0.5 w-12 bg-emerald-700/40 my-3 rounded"></div><p class="font-story analysis-copy text-sm sm:text-base leading-relaxed text-stone-700">${localizedText(marxAnalysis.body.en, marxAnalysis.body.fil)}</p></div><div class="flex items-center justify-between border-t border-emerald-900/15 pt-3"><span class="page-num text-emerald-900">${String(characters.length + 1).padStart(2, '0')}</span><span class="text-[11px] text-emerald-900/60 font-story italic">Noli Me Tangere</span></div></div></div>`;
      const introSummaryFace = (spread) => `<div class="face back paper-back bg-forest" data-spread="${spread}"><div class="page-inner"><div><p class="font-title text-[10px] tracking-[0.25em] text-emerald-800/80 uppercase">${localizedText('A short story guide', 'Maikling gabay sa kuwento')}</p><h2 class="font-title text-xl sm:text-2xl text-emerald-950 mt-2">Noli Me Tangere</h2><div class="h-0.5 w-12 bg-emerald-700/40 my-3 rounded"></div><p class="font-story intro-summary text-sm sm:text-base leading-relaxed text-stone-700">${localizedText(introduction.summary.en, introduction.summary.fil)}</p></div><div class="flex items-center justify-between border-t border-emerald-900/15 pt-3"><span class="page-num text-emerald-900">01</span><span class="text-[11px] text-emerald-900/60 font-story italic">${localizedText('Story summary', 'Buod ng kuwento')}</span></div></div></div>`;

const introGuideFace = (spread) => `<div class="face front paper-front bg-forest" data-spread="${spread}"><div class="page-inner intro-guide-page flex flex-col"><p class="font-title text-[10px] tracking-[0.25em] text-emerald-800/80 uppercase">${localizedText('How to navigate', 'Paano magbasa')}</p><h2 class="font-title text-xl sm:text-2xl text-emerald-950 mt-2">${localizedText('Explore the book', 'Tuklasin ang aklat')}</h2><div class="h-0.5 w-12 bg-emerald-700/40 my-3 rounded"></div><p class="font-story intro-guide text-sm sm:text-base leading-loose text-stone-700">${localizedText(introduction.guide.en, introduction.guide.fil)}</p><div class="-mt-14 mb-auto flex items-center justify-center"><img src="assets/textures/click-flip-vector.webp" alt="Navigation guide" class="max-h-56 sm:max-h-72 w-full max-w-[260px] object-contain select-none pointer-events-none" loading="lazy" decoding="async"></div></div></div>`;
      const closingFace = (spread) => `<div class="face front paper-front bg-forest" data-spread="${spread}"><div class="page-inner"><div><p class="font-title text-[10px] tracking-[0.25em] text-emerald-800/80 uppercase">${localizedText('Closing remarks', 'Pangwakas na pahayag')}</p><h2 class="font-title text-xl sm:text-2xl text-emerald-950 mt-2">${localizedText('The end', 'Wakas')}</h2><div class="h-0.5 w-12 bg-emerald-700/40 my-3 rounded"></div><p class="font-story closing-copy text-sm sm:text-base leading-relaxed text-stone-700">${localizedText('Thank you for reading this book. We hope it has helped you understand the characters and themes of Noli Me Tangere.', 'Salamat sa pagbabasa ng aklat na ito. Sana ay nakatulong ito sa iyong pag-unawa sa mga tauhan at tema ng Noli Me Tangere.')}</p></div><div class="flex items-center justify-between border-t border-emerald-900/15 pt-3"><span class="page-num text-emerald-900">${String(characters.length + 2).padStart(2, '0')}</span><span class="text-[11px] text-emerald-900/60 font-story italic">${localizedText('Closing remarks', 'Pangwakas na pahayag')}</span></div></div></div>`;
      const portraitFace = (character, index, spread) => `<div class="face front paper-front bg-forest" data-spread="${spread}"><div class="page-inner justify-end"><div class="popup-ground-shadow"></div><div class="popup-anchor"><div class="popup-character"><div class="popup-bob">${portrait(character, index)}</div></div></div><div class="flex items-center justify-between border-t border-emerald-900/15 pt-3"><span class="text-[11px] text-emerald-900/60 font-story italic">${character.name}</span><span class="page-num text-emerald-900">${String(index * 2 + 2).padStart(2, '0')}</span></div></div></div>`;

      // Cover and introduction form the opening spread; character sheets and the closing sheet follow.
      for (let sheetIndex = 0; sheetIndex <= characters.length + 1; sheetIndex++) {
        const sheet = document.createElement('div');
        sheet.className = 'sheet';
        sheet.dataset.index = String(sheetIndex);
        sheet.style.zIndex = String(characters.length + 2 - sheetIndex);
        if (sheetIndex === 0) {
          sheet.innerHTML = `<div class="face front cover-front" data-spread="0" role="img" aria-label="Noli Me Tangere front cover"></div>${introSummaryFace(1)}`;
        } else if (sheetIndex === 1) {
          sheet.innerHTML = `${introGuideFace(1)}${infoFace(characters[0], 0, 2)}`;
        } else {
          const characterIndex = sheetIndex - 2;
          const front = portraitFace(characters[characterIndex], characterIndex, characterIndex + 2);
          const back = characterIndex + 1 < characters.length
            ? infoFace(characters[characterIndex + 1], characterIndex + 1, characterIndex + 3)
            : analysisFace(characters.length + 2);
          sheet.innerHTML = front + back;
        }
        bookElement.appendChild(sheet);
      }

      const closingSheet = document.createElement('div');
      closingSheet.className = 'sheet';
      closingSheet.dataset.index = String(characters.length + 2);
      closingSheet.style.zIndex = '0';
      closingSheet.innerHTML = `${closingFace(characters.length + 2)}<div class="face back cover-back" data-spread="${characters.length + 3}"><div class="text-center text-amber-100/95 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] space-y-2"><p class="font-title text-sm sm:text-base tracking-wide font-semibold">Final Project sa PI 100 ni Icah Maria Solomon</p><p class="font-story text-sm sm:text-base text-amber-200/90">Instructor :Jester De Leon</p></div></div>`;
      bookElement.appendChild(closingSheet);

      // Cache the rendered elements used by navigation, accessibility, and loading updates.
      const sheets = Array.from(bookElement.querySelectorAll('.sheet'));
      const faces = Array.from(bookElement.querySelectorAll('.face'));
      const portraitCards = Array.from(bookElement.querySelectorAll('.portrait-card'));
      const portraitImages = Array.from(bookElement.querySelectorAll('.portrait-image'));
      const localizedElements = Array.from(document.querySelectorAll('[data-en][data-fil]'));
      const totalSheets = sheets.length; // Cover, introduction, 14 character sheets, and closing sheet.

    portraitCards.forEach((card) => {
        card.addEventListener('click', (event) => {
          event.stopPropagation();
          const isFlipped = card.classList.toggle('is-turned');
          card.setAttribute('aria-pressed', String(isFlipped));
          const characterInfo = document.querySelector(`[data-character-info="${card.dataset.characterCard}"]`);
          if (characterInfo) {
            characterInfo.querySelector('.character-bio').hidden = isFlipped;
            characterInfo.querySelector('.character-fate').hidden = !isFlipped;
          }
          syncNightBackground();
          syncPortraitImages(card);
          const characterName = characters.find((character) => card.dataset.characterCard === character.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')).name;
          const portraitLabel = isFlipped ? interfaceText[activeLanguage].showFirstPortrait : interfaceText[activeLanguage].showSecondPortrait;
          card.setAttribute('aria-label', `${portraitLabel} ${characterName}`);
          card.querySelector('.portrait-face-front').setAttribute('aria-hidden', String(isFlipped));
          card.querySelector('.portrait-face-back').setAttribute('aria-hidden', String(!isFlipped));
        });
      });
 function syncPortraitImages(activePortraitCard = document.querySelector('.face.paper-front.is-active .portrait-card')) {
        const visibleState = activePortraitCard?.classList.contains('is-turned') ? 'second' : 'first';
        portraitImages.forEach((image) => {
          const shouldLoad = image.closest('.portrait-card') === activePortraitCard
            && image.dataset.portraitState === visibleState;
          if (shouldLoad) {
            image.style.display = '';
            if (image.nextElementSibling) image.nextElementSibling.style.display = 'none';
            if (image.getAttribute('src') !== image.dataset.src) {
              image.loading = 'eager';
              image.setAttribute('src', image.dataset.src);
            }
          } else {
            image.removeAttribute('src');
            image.style.display = '';
            if (image.nextElementSibling) image.nextElementSibling.style.display = 'none';
          }
        });
      }
      const scene = document.getElementById('scene');
      const bookWrapper = document.getElementById('bookWrapper');
      const prevBtn = document.getElementById('prevBtn');
      const nextBtn = document.getElementById('nextBtn');
      const spreadBadge = document.getElementById('spreadBadge');
      const dotsContainer = document.getElementById('dotsContainer');
      const dustContainer = document.getElementById('dustContainer');
      const languageToggle = document.getElementById('languageToggle');
      const languageFilipino = document.getElementById('languageFilipino');
      const languageEnglish = document.getElementById('languageEnglish');
      const headerHintDesktop = document.getElementById('headerHintDesktop');
      const headerHintMobile = document.getElementById('headerHintMobile');

      const getSpreadTitles = (language) => [
        interfaceText[language].cover,
        interfaceText[language].introduction,
        ...characters.map((character, index) => `${String(index + 1).padStart(2, '0')} - ${character.name}`),
        interfaceText[language].analysis,
        interfaceText[language].backCover
      ];
      let spreadTitles = getSpreadTitles(activeLanguage);

      let currentSpread = 0;
      const nightBackgroundImage = new Image();
      const markNightBackgroundReady = () => document.body.classList.add('night-background-ready');
      if (typeof nightBackgroundImage.decode === 'function') {
        nightBackgroundImage.src = 'assets/textures/background-night.png';
        nightBackgroundImage.decode().then(markNightBackgroundReady).catch(() => {});
      } else {
        nightBackgroundImage.onload = markNightBackgroundReady;
        nightBackgroundImage.src = 'assets/textures/background-night.png';
      }

      /* ----------------------------------------------------------------------
         BLOCK 8: Music Player (automatic, no UI buttons)
         ---------------------------------------------------------------------- */
      const TRACKS = {
        day: new Audio('assets/audios/audio.mp3'),
        night: new Audio('assets/audios/audio-night.mp3'),
      };

      Object.values(TRACKS).forEach((audio) => {
        audio.loop = true;
        audio.preload = 'auto';
        audio.volume = 0.28;
      });

      let currentTrack = 'day';
      let isMusicPlaying = false;

      const playTrack = async (track) => {
        try {
          await TRACKS[track].play();
          isMusicPlaying = true;
        } catch {
          isMusicPlaying = false;
        }
      };

      const switchTrack = (track) => {
        if (!TRACKS[track] || currentTrack === track) return;
        TRACKS[currentTrack].pause();
        currentTrack = track;
        TRACKS[currentTrack].currentTime = 0;
        playTrack(currentTrack);
      };

      const unlockAudio = () => {
        if (!isMusicPlaying) playTrack(currentTrack);
        window.removeEventListener('pointerdown', unlockAudio);
      };
      window.addEventListener('pointerdown', unlockAudio, { once: true });

      function syncNightBackground() {
        const activePortraitCard = document.querySelector('.face.paper-front.is-active .portrait-card');
        const isFlipped = Boolean(activePortraitCard && activePortraitCard.classList.contains('is-turned'));
        document.body.classList.toggle('is-night', isFlipped);
        const nextTrack = isFlipped ? 'night' : 'day';
        if (currentTrack !== nextTrack) {
          switchTrack(nextTrack);
        }
      }

      /* ----------------------------------------------------------------------
         BLOCK 2: Ambient Dust Motes Generator
         Creates subtle floating particles across the background desk scene.
         ---------------------------------------------------------------------- */
      for (let i = 0; i < 18; i++) {
        const mote = document.createElement('div');
        mote.className = 'dust';
        mote.style.left = `${Math.random() * 100}%`;
        mote.style.animationDuration = `${12 + Math.random() * 18}s`;
        mote.style.animationDelay = `${-Math.random() * 20}s`;
        mote.style.opacity = (0.2 + Math.random() * 0.45).toFixed(2);
        const size = 2 + Math.random() * 2.5;
        mote.style.width = `${size}px`;
        mote.style.height = `${size}px`;
        dustContainer.appendChild(mote);
      }

      /* ----------------------------------------------------------------------
         BLOCK 3: Progress Dots Builder
         Generates clickable/tappable indicator dots for each spread.
         ---------------------------------------------------------------------- */
      const dots = spreadTitles.map((title, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.title = title;
        dot.setAttribute('aria-label', title);
        dot.className = 'w-2.5 h-2.5 rounded-full transition-all duration-300 bg-amber-100/25 hover:bg-amber-200/60';
        dot.addEventListener('click', () => goToSpread(idx));
        dotsContainer.appendChild(dot);
        return dot;
      });

      /* ----------------------------------------------------------------------
         BLOCK 4: Core Book Render & Pop-Up Activation
         Updates sheet flip classes, z-index stacking, centering, and triggers
         the 3D floating SVG character only on the active spread.
         ---------------------------------------------------------------------- */
      function updateBook() {
        sheets.forEach((sheet, idx) => {
          if (idx < currentSpread) {
            sheet.classList.add('flipped');
            // Flipped sheets stack in ascending order on the left side
            sheet.style.zIndex = idx + 1;
          } else {
            sheet.classList.remove('flipped');
            // Unflipped sheets stack in descending order on the right side
            sheet.style.zIndex = totalSheets - idx;
          }
        });

        // Update wrapper centering so the open spread sits dead-center on desktop
        bookWrapper.classList.toggle('is-open', currentSpread > 0 && currentSpread < totalSheets);
        bookWrapper.classList.toggle('is-closed-back', currentSpread === totalSheets);

        // Activate floating pop-up characters ONLY on the currently visible spread
        faces.forEach((face) => {
          const faceSpread = Number(face.dataset.spread);
          face.classList.toggle('is-active', faceSpread === currentSpread);
        });
        syncNightBackground();
        syncPortraitImages();

        // Update UI controls
        spreadBadge.textContent = spreadTitles[currentSpread];
        prevBtn.disabled = currentSpread === 0;
        nextBtn.disabled = currentSpread === totalSheets;

        dots.forEach((dot, idx) => {
          dot.title = spreadTitles[idx];
          dot.setAttribute('aria-label', spreadTitles[idx]);
          if (idx === currentSpread) {
            dot.setAttribute('aria-current', 'step');
            dot.className = 'w-6 h-2.5 rounded-full transition-all duration-300 bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.7)]';
          } else {
            dot.removeAttribute('aria-current');
            dot.className = 'w-2.5 h-2.5 rounded-full transition-all duration-300 bg-amber-100/25 hover:bg-amber-200/60';
          }
        });
      }

      function setLanguage(language) {
        activeLanguage = language === 'fil' ? 'fil' : 'en';
        const copy = interfaceText[activeLanguage];
        document.documentElement.lang = activeLanguage;
        document.documentElement.dataset.language = activeLanguage;
        languageToggle.setAttribute('aria-label', copy.chooseLanguage);
        languageFilipino.setAttribute('aria-pressed', String(activeLanguage === 'fil'));
        languageEnglish.setAttribute('aria-pressed', String(activeLanguage === 'en'));
        languageFilipino.className = activeLanguage === 'fil'
          ? 'rounded-full bg-amber-300/20 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-amber-100 transition'
          : 'rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide text-amber-100/70 transition';
        languageEnglish.className = activeLanguage === 'en'
          ? 'rounded-full bg-amber-300/20 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-amber-100 transition'
          : 'rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide text-amber-100/70 transition';

        headerHintDesktop.textContent = copy.desktopHint;
        headerHintMobile.textContent = copy.mobileHint;
        prevBtn.innerHTML = `<span aria-hidden="true">←</span> ${copy.previous}`;
        nextBtn.innerHTML = `${copy.next} <span aria-hidden="true">→</span>`;
        prevBtn.setAttribute('aria-label', copy.previousAria);
        nextBtn.setAttribute('aria-label', copy.nextAria);
        dotsContainer.setAttribute('aria-label', copy.progress);

        localizedElements.forEach((element) => {
          element.textContent = element.dataset[activeLanguage];
        });
        document.querySelectorAll('[data-portrait-state]').forEach((image) => {
          const alt = image.dataset.portraitState === 'second' ? copy.portraitAltSecond : copy.portraitAltFirst;
          image.alt = `${alt} ${image.dataset.characterName}`;
        });
        portraitCards.forEach((card) => {
          const isFlipped = card.classList.contains('is-turned');
          const label = isFlipped ? copy.showFirstPortrait : copy.showSecondPortrait;
          const characterName = characters.find((character) => card.dataset.characterCard === character.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')).name;
          card.setAttribute('aria-label', `${label} ${characterName}`);
        });

        spreadTitles = getSpreadTitles(activeLanguage);
        updateBook();
      }

      languageFilipino.addEventListener('click', () => setLanguage('fil'));
      languageEnglish.addEventListener('click', () => setLanguage('en'));
      setLanguage('fil');

      /* ----------------------------------------------------------------------
         BLOCK 5: Navigation (Click, Buttons, Keyboard)
         ---------------------------------------------------------------------- */
      let lastSwipeTime = 0;

      function goToSpread(target) {
        currentSpread = Math.max(0, Math.min(totalSheets, target));
        updateBook();
      }

      function nextPage() {
        if (currentSpread < totalSheets) {
          currentSpread++;
          updateBook();
        }
      }

      function prevPage() {
        if (currentSpread > 0) {
          currentSpread--;
          updateBook();
        }
      }

      // Click directly on sheets to turn forward (front face) or backward (back face)
      sheets.forEach((sheet, idx) => {
        sheet.addEventListener('click', (e) => {
          // Ignore synthetic click fired immediately after a touch swipe
          if (Date.now() - lastSwipeTime < 450) return;
          const activePortraitPage = e.target.closest('.face.paper-front.is-active');
          if (activePortraitPage && sheet.contains(activePortraitPage)) {
            const portraitCard = activePortraitPage.querySelector('.portrait-card');
            if (portraitCard) portraitCard.click();
            return;
          }
          if (sheet.classList.contains('flipped')) {
            prevPage();
          } else if (idx === currentSpread) {
            nextPage();
          }
        });
      });

      prevBtn.addEventListener('click', prevPage);
      nextBtn.addEventListener('click', nextPage);

      window.addEventListener('keydown', (e) => {
        const target = e.target instanceof Element ? e.target : null;
        if (target && target.closest('input, select, textarea, [contenteditable="true"]')) return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          nextPage();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          prevPage();
        } else if (e.key === ' ' && !target?.closest('button')) {
          e.preventDefault();
          nextPage();
        }
      });

      /* ----------------------------------------------------------------------
         BLOCK 6: Mobile Touch Swipe Gestures
         Detects left/right horizontal swipes on the 3D scene to flip pages.
         ---------------------------------------------------------------------- */
      let touchStartX = 0;
      let touchStartY = 0;
      const SWIPE_THRESHOLD = 45;

      scene.addEventListener('touchstart', (e) => {
        const touch = e.changedTouches[0];
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
      }, { passive: true });

      scene.addEventListener('touchend', (e) => {
        const touch = e.changedTouches[0];
        const dx = touch.clientX - touchStartX;
        const dy = touch.clientY - touchStartY;

        // Only trigger page flip on deliberate horizontal swipes
        if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
          lastSwipeTime = Date.now();
          if (dx < 0) {
            nextPage(); // Swipe left -> Next page
          } else {
            prevPage(); // Swipe right -> Previous page
          }
        }
      }, { passive: true });

      /* ----------------------------------------------------------------------
         BLOCK 7: Desktop Mouse-Move Parallax Tilt
         Subtly tilts the book around its lectern angle (~12deg) and shifts shadows.
         ---------------------------------------------------------------------- */
   document.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 860 || window.matchMedia('(hover: none)').matches) return;

        const nx = (e.clientX / window.innerWidth) - 0.5;
        const ny = (e.clientY / window.innerHeight) - 0.5;

        const tiltY = (nx * 14).toFixed(2);
        const tiltX = (12 - ny * 4).toFixed(2);
        const shadowX = (-nx * 24).toFixed(1);
        const shadowY = (24 - ny * 14).toFixed(1);

        bookElement.style.setProperty('--tilt-x', `${tiltX}deg`);
        bookElement.style.setProperty('--tilt-y', `${tiltY}deg`);
        document.documentElement.style.setProperty('--shadow-x', `${shadowX}px`);
        document.documentElement.style.setProperty('--shadow-y', `${shadowY}px`);
      });

      updateBook();
    })();
