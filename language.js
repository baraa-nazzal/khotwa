/* Khotwa bilingual interface. Original curriculum and stored data remain Arabic. */
(function () {
  'use strict';
  const storageKey = 'khLanguage';
  const rows = [
    ['خُطوة','Khotwa'],['خُطوة | طريقك نحو 99','Khotwa | Your path to 99'],
    ['اسعَ، وتوكّل، وحقّق حلمك.','Work hard, trust in God, and achieve your dream.'],
    ['◐ المظهر','◐ Theme'],['خُطوة • نسخة 3 • مخطط ذكي محلي • بياناتك محفوظة في هذا المتصفح','Khotwa • Version 3 • Smart study planner • Your data stays in this browser'],
    ['اليوم','Today'],['المنهاج والتراكمات','Curriculum & Backlog'],['أسئلة وزارية للدروس','Past Exam Questions'],['الامتحانات','Exams'],['متابعة التقدم','Progress'],['ملفي والإعدادات','Profile & Settings'],['أدعية وأذكار','Prayers & Reminders'],['جدول المدرسة','School Timetable'],['بناء المنهاج','Build Curriculum'],['العلامات ونقاط الضعف','Results & Weak Areas'],['مرجع القوانين','Formula Reference'],
    ['الرياضيات','Mathematics'],['الفيزياء','Physics'],['الكيمياء','Chemistry'],['الأحياء','Biology'],['العربية','Arabic'],['الإنجليزية','English'],['التربية الإسلامية','Islamic Education'],['التكنولوجيا','Technology'],
    ['رياضيات','Mathematics'],['فيزياء','Physics'],['كيمياء','Chemistry'],['أحياء','Biology'],['عربي','Arabic'],['عربية','Arabic'],['إنجليزي','English'],['انجليزي','English'],['دين','Religion'],['تكنولوجيا','Technology'],
    ['شرح الدرس','Lesson explanation'],['الكتاب الوزاري','Official textbook'],['تمارين الدرس','Lesson exercises'],['أسئلة الفصل','Chapter questions'],['أسئلة الوحدة','Unit questions'],['الدوسية','Workbook'],['التصنيفي','Topic-based past papers'],['مراجعة','Review'],
    ['أهلاً،','Welcome,'],['طالب 1','Student 1'],['نوع اليوم','Day type'],['عطلة','Day off'],['دوام','School day'],['مراجعة الخميس','Thursday review'],['✦ أنشئ خطتي / أعد توزيعها','✦ Generate / rebuild my plan'],['تغيير نوع اليوم (عطلة)','Toggle day off'],['إنجاز اليوم','Today’s completion'],['ساعات الخطة','Planned hours'],['التراكمات (ساعة)','Backlog (hours)'],['أقرب امتحان','Next exam'],['لا يوجد','None'],['خطتك الدراسية','Your study plan'],
    ['الكتاب أولًا، ثم تمارين الدرس وأسئلة الفصل والوحدة. تصنيفي لمادتين يوميًا من الدروس التي درستها. راجع الخطة حسب نطاق امتحانك.','Start with the textbook, then lesson, chapter and unit exercises. Practice past questions for two subjects daily. Adjust the plan to your exam scope.'],
    ['أضف دروسك ومصادرها أولاً، ثم أنشئ خطة اليوم.','Add lessons and study resources, then generate today’s plan.'],['إضافة درس','Add a lesson'],['ابدأ','Start'],['مؤقت التركيز','Focus timer'],['ساعة','1 hour'],['إيقاف / استئناف','Pause / resume'],['خطوة اليوم','Today’s step'],['أتقن الكتاب أولًا، ثم حل التصنيفي على مادتين. المدد تقديرية؛ عدّلها لتناسب تقدّمك.','Master the textbook first, then practice past questions for two subjects. Adjust estimated durations to your progress.'],['أنشئ خطة تشمل التصنيفي','Generate a plan with past-paper practice'],['جلسة التركيز','Focus session'],['مدة مخصصة','Custom duration'],['ابدأ المدة المخصصة','Start custom session'],['اضبط استراحتك من الإعدادات. المؤقت يعمل أثناء فتح الصفحة.','Adjust breaks in Settings. The timer runs while this page is open.'],['تذكيرات اليوم','Today’s reminders'],
    ['تصنيفي / وزاري شامل — من الدروس التي درستها، مع تصحيح الأخطاء','Past-paper practice on studied lessons, with error correction'],['مراجعة من بداية المادة','Review from the beginning'],['الكتاب والمفاهيم الأساسية','Textbook and key concepts'],['أسئلة الفصل والوحدة','Chapter and unit questions'],['اختبار وتصحيح الأخطاء','Test and correct mistakes'],['مراجعة الامتحان وحل أسئلة الكتاب','Exam review and textbook questions'],['وقت الخميس المتاح أقل من 4 ساعات؛ عدّل بداية الدراسة أو الساعات.','Less than four hours are available on Thursday; adjust your start time or study hours.'],['المواقيت التلقائية غير متاحة؛ وُزّعت الاستراحات حسب الأوقات اليدوية في الإعدادات، راجعها حسب تقويم مسجدك.','Automatic prayer times are unavailable. Check the manually configured times against your local mosque calendar.'],
    ['إضافة درس أو مهمة','Add a lesson or task'],['جديد: أضف الدرس مرة واحدة مع مراحل الكتاب والأسئلة والشرح.','New: add a lesson once with its textbook, practice and explanation stages.'],['إضافة درس متكامل','Add a complete lesson'],['أضف لكل درس مهامه منفصلة: الكتاب، التمارين، أسئلة الفصل والوحدة والتصنيفي. تفاصيل الدروس والحذف تُثبت بعد مراجعة الفهارس؛ لا نفترض أنك أنجزت أي درس.','Add separate tasks for textbook study, exercises, chapter/unit questions and past papers. Lesson coverage is verified against textbook indexes; no lesson is assumed complete.'],['المادة','Subject'],['الوحدة / الفصل','Unit / Chapter'],['الوحدة الأولى','Unit 1'],['الدرس','Lesson'],['اسم الدرس','Lesson name'],['المصدر','Resource'],['الوقت المتوقع بالدقائق','Estimated time (minutes)'],['الصفحات / ملاحظات','Pages / Notes'],['ص 10–15','pp. 10–15'],['متراكم','Backlog'],['إضافة إلى المنهاج','Add to curriculum'],['دروسي ومهامي','My lessons and tasks'],['أنجزت','Mark complete'],['إعادة','Reset'],['حذف','Delete'],['بانتظار إضافة الفهارس.','Waiting for curriculum indexes.'],['ضبط المدد والتراكمات','Adjust durations and backlog'],['المدد تقديرية وليست حكمًا على صعوبة الدرس. الحذف المؤكد فقط: الأعداد المركبة والفيزياء الحديثة؛ حذف بقية المواد غير مثبت.','Durations are estimates, not measures of difficulty. Confirmed omissions: complex numbers and modern physics; other omissions are unverified.'],['اختر المادة','Select a subject'],['الدقائق المتوقعة','Estimated minutes'],
    ['إضافة امتحان','Add an exam'],['التاريخ','Date'],['عنوان الدرس / النطاق (اختياري)','Lesson title / Scope (optional)'],['امتحاناتي','My exams'],['لا توجد امتحانات مسجلة','No exams recorded'],['التحضير للامتحانات','Exam preparation'],['النطاق يُكتب كما في عنوان الوحدة أو الدرس. اختر الامتحان لإنشاء خطته حتى اليوم السابق، مع إبقاء المهام المكتملة.','Enter the scope using the original unit or lesson title. Select an exam to schedule preparation through the preceding day, keeping completed tasks.'],['وزّع التحضير حتى الامتحان','Schedule preparation until exam day'],
    ['متابعة المدرسة والمركز والطالب','Track school, tutoring and personal progress'],['أدخل نسبة التقدم بناءً على نفس وحدات المنهاج، وحدّثها أسبوعياً.','Enter progress for the same curriculum units and update weekly.'],['المدرسة','School'],['المركز','Tutoring center'],['أنا','Me'],['المستهدف %','Target %'],['المدرسة %','School %'],['المركز %','Tutoring %'],['أنا %','My progress %'],['مستواي','My level'],['متوسط','Average'],['ضعيف','Needs improvement'],['ممتاز','Excellent'],['وين وصلت؟','Where are you now?'],['اختَر آخر درس وصلت له؛ هذا لا يعني أنك أتقنت كل ما قبله.','Choose the last lesson you reached; this does not mean you mastered all earlier lessons.'],['لم أحدد بعد','Not selected yet'],['حدّد إتقان كل مرحلة من «المنهاج والتراكمات»؛ نسبة الإنجاز تُحسب من المراحل المنجزة.','Mark each completed stage in Curriculum & Backlog. Completion is calculated from finished stages.'],
    ['ملف الطالب','Student profile'],['الملفات المحلية','Local profiles'],['طالب جديد','New student'],['اسم الطالب','Student name'],['إضافة ملف مستقل','Add a separate profile'],['الوقت المتاح','Available time'],['بداية الدراسة في الدوام','School-day study start'],['ساعات الدوام','School-day study hours'],['بداية الدراسة في العطلة','Day-off study start'],['ساعات العطلة','Day-off study hours'],['مدة استراحة الصلاة بالدقائق','Prayer break (minutes)'],['أيام الدوام','School days'],['الأحد','Sunday'],['الاثنين','Monday'],['الثلاثاء','Tuesday'],['الأربعاء','Wednesday'],['الخميس','Thursday'],['الجمعة','Friday'],['السبت','Saturday'],['مواقيت الصلاة','Prayer times'],['تحديث تلقائي من الإنترنت — جنين','Automatic online updates — Jenin'],['تحديث الآن','Update now'],['الفجر','Fajr'],['الظهر','Dhuhr'],['العصر','Asr'],['المغرب','Maghrib'],['العشاء','Isha'],['نسخة احتياطية','Backup'],['تصدير البيانات JSON','Export JSON data'],['استيراد نسخة (يستبدل البيانات الحالية)','Import backup (replaces current data)'],['الخصوصي والالتزامات الأسبوعية','Tutoring & weekly commitments'],['اسم الحصة أو الالتزام','Class or commitment name'],['إضافة','Add'],['المؤقّت والمظهر','Timer & appearance'],['مدة الجلسة بالدقائق','Session length (minutes)'],['الاستراحة بالدقائق','Break (minutes)'],['إظهار الآيات والأدعية','Show verses and prayers'],['تذكيرات المكمّلات','Supplement reminders'],['تذكير بما تستخدمه فقط، دون اقتراح نوع أو جرعة. يعمل أثناء فتح الصفحة.','Reminders for your existing supplements only, without dosage recommendations. Works while the page is open.'],['اسم التذكير','Reminder name'],['مفعّل','Enabled'],['موعد المكمّل حسب تعليمات استخدامه','Supplement reminder (as directed)'],['موعد المكمّل الثاني بعد جلسة الدراسة','Second supplement reminder after studying'],['مواقيت شهر دون إنترنت','Offline monthly prayer times'],['تحميل مواقيت الشهر المختار','Download selected month'],['حمّلها مرة أثناء الاتصال؛ الدراسة والبيانات تعمل دون إنترنت.','Download once while online; study tools and saved data work offline.'],['جارٍ تحميل الشهر…','Downloading month…'],['تعذر التحميل؛ تحقق من الإنترنت وأعد المحاولة. لم تُحذف المواقيت المحفوظة.','Download failed. Check your connection and retry. Saved times were not deleted.'],
    ['بناء المنهاج من الفهارس','Build curriculum from textbook indexes'],['أدخل عنوان الدرس وصفحاته، ثم عدّل الوقت لكل مصدر. الصفر يعني تخطي المرحلة. أسئلة الفصل والوحدة تضاف عند نهايتهما فقط.','Enter the lesson title and pages, then adjust each resource’s duration. Zero skips that stage. Add chapter and unit questions at their end.'],['عنوان الدرس','Lesson title'],['الصفحات','Pages'],['درس متراكم','Backlog lesson'],['إضافة جميع المراحل','Add all stages'],['المادة المفضلة (يمكن تجاوزها عند امتحان عاجل)','Preferred subject (may be overridden by an urgent exam)'],['اختيار تلقائي','Automatic selection'],['ملخص المنهاج','Curriculum overview'],['حسب الصورة المرسلة • ترتيب الحصص من الأولى إلى السابعة','Class periods in order, from first to seventh'],
    ['أدعية المذاكرة','Study prayers'],['عند الأذان','At the call to prayer'],['التنبيه داخل الصفحة فقط أثناء فتحها، حسب مواقيت اليوم. لا يعمل التنبيه إذا كانت الصفحة مغلقة.','Alerts work only while this page is open, based on today’s prayer times.'],
    ['علامات الامتحانات ونقاط الضعف','Exam results & weak areas'],['الدرس الذي خسرت فيه علامات','Lesson where marks were lost'],['علامتك','Your score'],['العلامة الكلية','Maximum score'],['عدم فهم','Understanding'],['نسيان','Forgetting'],['خطأ حسابي','Calculation error'],['ضيق وقت','Time pressure'],['أخرى','Other'],['حفظ النتيجة','Save result'],['العلامة وحدها لا تحدّد الخطأ؛ اكتب اسم الدرس والسبب. النتائج الأقل من 70% ترفع أولوية المادة بالخطة.','A score alone does not identify the issue. Enter the lesson and reason. Scores below 70% increase the subject’s priority.'],['ارجع لشرح الكتاب ومثاله ثم حل مثالًا مستقلًا.','Review the textbook explanation and example, then solve one independently.'],['استرجع دون كتاب، ثم راجع لاحقًا.','Recall without the book, then review later.'],['راجع الإشارات والوحدات واكتب خطوات الحل.','Check signs and units and write out your steps.'],['تدرّب على مجموعة أسئلة بوقت محدد.','Practice a set of questions under timed conditions.'],['راجع الخطأ وحدّد إجراءً لمعالجته.','Review the error and choose a corrective action.'],
    ['مرجع القوانين والقواعد','Formula & rule reference'],['مرجع أولي يعمل دون إنترنت، وليس ملخصًا كاملًا للمنهاج. استكماله ومطابقته يحتاج صفحات الدروس؛ لا يتضمن الوحدات المحذوفة.','A starter reference available offline, not a complete curriculum summary. Further textbook verification is needed; omitted units are excluded.'],['بانتظار إعداد مرجع هذه المادة من الكتاب.','Reference for this subject is not ready yet.'],
    ['أسئلة وزارية على هذا الدرس','Past exam questions for this lesson'],['أرشيف أوراق الامتحانات الكاملة','Full exam paper archive'],['لم تُضف أسئلة وزارية لهذا الدرس بعد.','No past exam questions added for this lesson yet.'],['أنشئي المنهاج أولاً من «بناء المنهاج»، ثم تظهر الدروس هنا.','Build the curriculum first to see its lessons here.'],['«كل سؤال بتحلّه اليوم بيقرّبك من هدفك.»','“Every question you solve today brings you closer to your goal.”'],['١ · المادة','1 · Subject'],['٢ · الوحدة','2 · Unit'],['٣ · الدرس','3 · Lesson'],['روابط أوراق التوجيهي العلمي · 2024–2026','Scientific Tawjihi exam papers · 2024–2026'],['أرشيف المادة','Subject archive'],['أوراق الدورة الأولى','First-session papers'],['الفرع العلمي','Scientific stream'],['اختيار من متعدد','Multiple choice'],['إجابة كتابية','Written response'],['إظهار الحل','Show solution'],['الحل غير متوفر بعد.','Solution not available yet.'],['الإجابة (نموذج الوزارة):','Answer (official key):'],['الإجابة (حل محسوب من خطوة):','Answer (Khotwa calculation):'],['الإجابة (حل منشور):','Answer (published solution):'],['شرح خطوة:','Khotwa explanation:'],['حل جزئي:','Partial solution:'],['رابط الورقة (للتوثيق)','Original exam paper (source)'],['ملف أسئلة مصنفة (رابط خارجي، 2019–2025)','Topic-based question file (external, 2019–2025)'],['ملف الإجابات','Answer file'],['مجلد المصدر','Source folder'],['السنة والدورة ورقم السؤال مكتوبة بجانب كل سؤال في الملف.','The year, session and question number appear next to each question in the file.'],
    ['فهم الكتاب وأمثلته','Study textbook and examples'],['حل تمارين الدرس','Solve lesson exercises'],['مراجعة واسترجاع','Review and recall'],['وقت تقديري قابل للتعديل','Editable estimated time'],['قراءة وفهم نصوص الكتاب','Reading comprehension'],['مفردات الكتاب','Textbook vocabulary'],['قواعد الكتاب','Textbook grammar'],['كتابة وتعبير','Writing'],['تمارين الكتاب','Textbook exercises'],['التصنيفي والوزاري','Topic-based past-paper practice'],['فهم الدرس وأمثلته','Study lesson and examples'],['تمارين ومراجعة','Exercises and review'],
    ['حساب التفاضل','Differentiation'],['متوسط التغير','Average rate of change'],['قواعد الاشتقاق','Differentiation rules'],['مشتقات الاقترانات المثلثية','Trigonometric derivatives'],['قاعدة لوبيتال ومشتقة الاقتران الأسي واللوغاريتمي','L’Hôpital’s rule; exponential and logarithmic derivatives'],['تطبيقات هندسية وفيزيائية','Geometric and physical applications'],['قاعدة السلسلة','Chain rule'],['الاشتقاق الضمني','Implicit differentiation'],['تطبيقات التفاضل','Applications of differentiation'],['نظريتا رول والقيمة المتوسطة','Rolle’s and mean value theorems'],['الاقترانات المتزايدة والمتناقصة','Increasing and decreasing functions'],['القيم القصوى','Extrema'],['التقعر ونقط الانعطاف','Concavity and inflection points'],['تطبيقات عملية على القيم القصوى','Optimization applications'],['المصفوفات والمحددات','Matrices and determinants'],['المصفوفة','Matrix'],['العمليات على المصفوفات','Matrix operations'],['المحددات','Determinants'],['النظير الضربي للمصفوفة المربعة','Inverse of a square matrix'],['حل أنظمة المعادلات الخطية باستخدام المصفوفات','Solving linear systems with matrices'],['التكامل غير المحدود وتطبيقاته','Indefinite integration and applications'],['التكامل غير المحدود','Indefinite integration'],['قواعد التكامل غير المحدود','Indefinite integration rules'],['تطبيقات التكامل غير المحدود','Applications of indefinite integration'],['طرق التكامل','Integration techniques'],['التكامل المحدود وتطبيقاته','Definite integration and applications'],['التجزئة ومجموع ريمان','Partitions and Riemann sums'],['التكامل المحدود','Definite integration'],['العلاقة بين التفاضل والتكامل','Fundamental theorem of calculus'],['خصائص التكامل المحدود','Properties of definite integrals'],['تطبيقات التكامل المحدود','Applications of definite integrals'],
    ['الميكانيكا','Mechanics'],['الزخم الخطي والدفع','Linear momentum and impulse'],['التصادمات','Collisions'],['الحركة الدورانية','Rotational motion'],['الكهرباء المتحركة','Current electricity'],['التيار الكهربائي والمقاومة','Electric current and resistance'],['دارات التيار المستمر','DC circuits'],['الكهرومغناطيسية','Electromagnetism'],['المجال المغناطيسي','Magnetic field'],['القوة المغناطيسية','Magnetic force'],['الحث الكهرومغناطيسي','Electromagnetic induction'],['الزخم الخطي','Linear momentum'],['الدفع','Impulse'],['حفظ الزخم','Conservation of momentum'],['الدوران','Rotation'],['قانون أوم','Ohm’s law'],['القدرة الكهربائية','Electrical power'],['الحث','Induction'],
    ['البناء الإلكتروني للذرة','Electronic structure of the atom'],['الضوء مفتاح البناء الإلكتروني','Light and electronic structure'],['الطيف الذري','Atomic spectrum'],['نظرية بور لذرة الهيدروجين','Bohr model of hydrogen'],['نظرية الميكانيك الكمي','Quantum mechanical model'],['قواعد التركيب الإلكتروني','Electron configuration rules'],['العدد الذري وإلكترونات التكافؤ','Atomic number and valence electrons'],['الصفات الدورية ونظرية رابطة التكافؤ','Periodic properties and valence bond theory'],['الجدول الدوري الحديث','Modern periodic table'],['الخصائص الدورية للعناصر','Periodic properties of elements'],['العناصر الانتقالية في الدورة الرابعة','Fourth-period transition elements'],['نظرية رابطة التكافؤ','Valence bond theory'],['الحموض والقواعد','Acids and bases'],['الخواص العامة للحموض والقواعد','General properties of acids and bases'],['تطور مفهومي الحمض والقاعدة','Evolution of acid–base concepts'],['التأين الذاتي للماء والرقم الهيدروجيني','Water autoionization and pH'],['الاتزان في محاليل الحموض والقواعد الضعيفة','Equilibrium in weak acid and base solutions'],['الخواص الحمضية والقاعدية لمحاليل الأملاح','Acid–base properties of salt solutions'],['الأيون المشترك والمحلول المنظم','Common-ion effect and buffers'],['المعايرة بين الحموض والقواعد','Acid–base titration'],['الديناميكا الحرارية وسرعة التفاعلات','Thermodynamics and reaction kinetics'],['الديناميكا الحرارية','Thermodynamics'],['سرعة التفاعل الكيميائي وميكانيكيته','Reaction rates and mechanisms'],['الكيمياء العضوية','Organic chemistry'],['المركبات العضوية','Organic compounds'],['هاليدات الألكيل','Alkyl halides'],['الكحولات','Alcohols'],['الألدهيدات والكيتونات','Aldehydes and ketones'],['الحموض الكربوكسيلية','Carboxylic acids'],['الإسترات','Esters'],['الأمينات','Amines'],['الكيمياء الكهربائية','Electrochemistry'],['الخلايا الجلفانية','Galvanic cells'],['تركيب الخلايا الجلفانية وعملها','Galvanic cell structure and operation'],['جهد القطب القياسي','Standard electrode potential'],['حساب جهد الخلايا الجلفانية','Calculating galvanic cell voltage'],['تطبيقات على الخلايا الجلفانية','Galvanic cell applications'],['خلايا التحليل الكهربائي','Electrolytic cells'],['التحليل الكهربائي لمصاهير المواد الأيونية','Electrolysis of molten ionic compounds'],['التحليل الكهربائي لمحاليل المواد الأيونية','Electrolysis of ionic solutions'],['تطبيقات على التحليل الكهربائي','Electrolysis applications'],['الحسابات الكمية في التحليل الكهربائي','Quantitative electrolysis calculations'],['الرقم الهيدروجيني','pH'],['ثابت الماء','Water ion-product constant'],['سرعة التفاعل','Reaction rate'],
    ['العمليات الحيوية في الخلية','Cellular processes'],['تدفق الطاقة','Energy flow'],['من الجين إلى البروتين','From gene to protein'],['الوراثة','Genetics'],['قوانين مندل في الوراثة','Mendelian inheritance'],['الصفات غير المندلية','Non-Mendelian inheritance'],['تطبيقات في علم الوراثة','Genetics applications'],['أجهزة جسم الإنسان','Human body systems'],['الجهاز الهيكلي','Skeletal system'],['جهاز الدوران','Circulatory system'],['الجهاز المناعي','Immune system'],['الكائنات الدقيقة','Microorganisms'],['البكتيريا','Bacteria'],['الفيروسات','Viruses'],
    ['قواعد البيانات','Databases'],['إدارة قواعد البيانات','Database management'],['الاستعلامات ولغة SQL','Queries and SQL'],['النماذج والتقارير','Forms and reports'],['تطبيقات الهاتف الذكي','Smartphone apps'],['أنظمة تشغيل الهاتف الذكي','Mobile operating systems'],['تطبيقي الخاص على هاتفي','My own mobile app'],['الرسم الهندسي وتصميم الروبوت','Engineering drawing and robot design'],['الرسم الهندسي المحوسب ثلاثي الأبعاد','3D computer-aided drawing'],['تصميم الروبوت بمساعدة الحاسوب','Computer-aided robot design'],['شبكات الاتصال','Communication networks'],['طبقات نموذج OSI','OSI model layers'],['أجهزة الشبكة المنزلية','Home networking devices'],
    ['القرآن الكريم','The Holy Quran'],['العقيدة الإسلامية','Islamic creed'],['الحديث الشريف','Hadith'],['السير والتراجم','Biographies'],['الفقه الإسلامي','Islamic jurisprudence'],['نص الوحدة','Unit text'],['التعبير','Composition'],
    ['وضع يدوي — تأكد من صحة المواقيت للتاريخ المختار.','Manual mode — verify prayer times for the selected date.'],['تعذر الاتصال. أعد المحاولة أو أوقف التحديث التلقائي وأدخل مواقيت هذا اليوم يدويًا.','Connection failed. Retry or disable automatic updates and enter today’s times manually.'],
    ['أدخل عنوان الدرس','Enter the lesson title.'],['راجع مدد المراحل','Check the stage durations.'],['أدخل اسم الدرس ومدة لا تقل عن 10 دقائق','Enter a lesson name and at least 10 minutes.'],['حذف المهمة؟','Delete this task?'],['اختر اسماً جديداً','Choose a new name.'],['استبدال الملفات الحالية؟','Replace current profiles?'],['ملف غير صالح','Invalid file.'],['انتهت جلسة التركيز','Focus session complete.'],['راجع العلامة والمجموع','Check your score and maximum.'],['تخطيط الامتحان متاح خلال الستين يومًا القادمة','Exam planning is available for the next 60 days.'],['تم إنشاء خطط الأيام السابقة للامتحان. راجعها من تاريخ اليوم؛ المدد تقديرية ولا تعني اكتمال التحضير.','Preparation plans have been created. Review them from today onward; durations are estimates, not a guarantee of readiness.']
  ];
  const dict = new Map(rows);
  const patterns = [
    [/^أهلاً،\s*(.*)$/u,(_,v)=>'Welcome, '+(dict.get(v)||v)],
    [/^(\d+)\s*دقيقة$/u,(_,n)=>n+' min'],
    [/^(\d+)\s*يوم$/u,(_,n)=>n+' days'],
    [/^السؤال الأول\s*[—–-]?\s*الفقرة\s*(\d+)$/u,(_,n)=>'Question 1 — Part '+n],
    [/^السؤال الأول\s*\((\d+)\)$/u,(_,n)=>'Question 1 ('+n+')'],
    [/^ص\s*(\d+)$/u,(_,n)=>'p. '+n],
    [/^متبقٍ\s*(\d+)\s*دقيقة من\s*(\d+)$/u,(_,a,b)=>a+' of '+b+' min remaining'],
    [/^(\d+)\s*مرحلة\s*•\s*المتبقي\s*([\d.]+)\s*من\s*([\d.]+)\s*ساعة$/u,(_,n,a,b)=>n+' stages • '+a+' of '+b+' hours remaining'],
    [/^(\d+)\s*سؤال\/فقرة\. التصنيف حسب الدرس من ترتيب خطوة\. راجع الورقة لنص السؤال الأصلي\.$/u,(_,n)=>n+' questions/parts. Grouped by lesson by Khotwa. See the paper for the original wording.'],
    [/^جارٍ جلب مواقيت جنين للتاريخ\s*(.*?)…$/u,(_,d)=>'Fetching Jenin prayer times for '+d+'…'],
    [/^جنين • (.*?) • مواقيت محسوبة عبر AlAdhan، رابطة العالم الإسلامي، بتوقيت فلسطين\. قد تختلف عن تقويم المسجد المحلي\.$/u,(_,d)=>'Jenin • '+d+' • AlAdhan, Muslim World League method, Palestine time. Local mosque times may differ.'],
    [/^التاريخ المختار:\s*(.*?)\. تتحدث المواقيت عند فتح الصفحة وتغيير التاريخ، وتُحفظ للاستخدام دون إنترنت\. أوقف الخيار للتعديل اليدوي\.$/u,(_,d)=>'Selected date: '+d+'. Times refresh when opening the page or changing the date and are cached for offline use. Disable automatic updates to edit manually.'],
    [/^تم حفظ مواقيت\s*(\d+)\s*يومًا\. متاحة الآن دون نت\.$/u,(_,n)=>'Saved prayer times for '+n+' days. Available offline.'],
    [/^بقي\s*(\d+)\s*دقيقة غير موزعة: قد تكون المهام قليلة أو الوقت المتاح قبل النوم غير كافٍ\.$/u,(_,n)=>n+' minutes remain unscheduled: there may be too few tasks or insufficient time before bedtime.']
  ];
  function translate(value, depth=0) {
    const s = String(value);
    const t = s.trim();
    if (!t || !/[\u0600-\u06ff]/u.test(t)) return s;
    let out = dict.get(t);
    if (out === undefined) {
      for (const [re, fn] of patterns) {
        if (re.test(t)) { out=t.replace(re,fn); break; }
      }
    }
    if (out === undefined && depth<2 && / [·—|•‹] /u.test(t)) {
      out=t.split(/( [·—|•‹] )/u).map((part,i)=>i%2?part:translate(part,depth+1)).join('');
    }
    if (out === undefined && t.endsWith(' (دقيقة)')) out=translate(t.slice(0,-8),depth+1)+' (min)';
    if (out === undefined) return s;
    return s.slice(0,s.indexOf(t))+out+s.slice(s.indexOf(t)+t.length);
  }
  const originalLang = document.documentElement.lang;
  const english = localStorage.getItem(storageKey)==='en';
  const switcher = document.createElement('button');
  switcher.type='button';
  switcher.className='secondary';
  switcher.textContent=english?'العربية':'English';
  switcher.setAttribute('aria-label',english?'Switch to Arabic':'Switch to English');
  switcher.style.marginInlineStart='8px';
  const controls=document.querySelector('header > div');
  if(controls) controls.appendChild(switcher);
  switcher.addEventListener('click',()=>{
    localStorage.setItem(storageKey,english?'ar':'en');
    // Reload original renderer instead of mutating any underlying Arabic keys.
    location.reload();
  });
  if(!english) return;
  document.documentElement.lang='en';
  document.documentElement.dir='ltr';
  document.title=translate(document.title);
  const style=document.createElement('style');
  style.textContent='html[lang="en"] header>div{float:right!important}html[lang="en"] .notice{border-right:0;border-left:3px solid var(--gold)}html[lang="en"] .verse,html[lang="en"] .faith-stickers,html[lang="en"] .mqab ul,html[lang="en"] .mqt,html[lang="en"] .mqopt,html[lang="en"] .mqo{direction:rtl;unicode-bidi:plaintext}';
  document.head.appendChild(style);
  const exclusions='script,style,textarea,.verse,.faith-stickers,.mqt,.mqo,.mqab ul,[data-no-translate]';
  function localize(root){
    if(root.nodeType===1 && root.closest(exclusions)) return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let node;
    while((node=walker.nextNode())){
      const parent=node.parentElement;
      if(!parent || parent.closest(exclusions) || parent===switcher) continue;
      const value=translate(node.nodeValue);
      if(value!==node.nodeValue){
        // Option labels may be English but values must remain the original Arabic.
        if(parent.tagName==='OPTION'&&!parent.hasAttribute('value')) parent.value=parent.value;
        node.nodeValue=value;
      }
    }
    if(root.nodeType===1){
      const els=[root,...root.querySelectorAll('[placeholder],[aria-label],[title]')];
      for(const el of els){
        if(el===switcher||el.closest(exclusions))continue;
        for(const attr of ['placeholder','aria-label','title']){
          if(!el.hasAttribute(attr))continue;
          const old=el.getAttribute(attr), next=translate(old);
          if(next!==old)el.setAttribute(attr,next);
        }
      }
    }
  }
  const nativeAlert=window.alert.bind(window),nativeConfirm=window.confirm.bind(window);
  window.alert=(message)=>nativeAlert(translate(message));
  window.confirm=(message)=>nativeConfirm(translate(message));
  // Renderers replace their HTML on navigation; translate only the presentation.
  const observer=new MutationObserver(records=>{
    for(const record of records){
      if(record.type==='characterData'){
        const parent=record.target.parentElement;
        if(parent)localize(parent);
      }else{
        for(const node of record.addedNodes){
          if(node.nodeType===1)localize(node);
          else if(node.nodeType===3&&node.parentElement)localize(node.parentElement);
        }
      }
    }
  });
  localize(document.body);
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});
})();
