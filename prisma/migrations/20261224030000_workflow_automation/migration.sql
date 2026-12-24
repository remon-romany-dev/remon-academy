INSERT INTO `Course` (`id`, `slug`, `title`, `track`, `hours`, `priceEgp`, `listPriceEgp`, `attendance`, `summary`, `audience`, `outcomes`, `published`, `sort`, `createdAt`, `updatedAt`)
SELECT 'course-workflow-automation', 'workflow-automation', 'أتمتة الشغل والعمليات', 'ai', 120, 10500, 12500, 'أونلاين',
  'تحلّل خطوة الشغل قبل ما تأتمتها، وتبني المسار بـ n8n، وتراجع كل رقم. مش كورس أدوات الذكاء الاصطناعي القصير، ومش دبلومة تعلّم الآلة.',
  'مناسب لصاحب شغل أو موظف عايز يختصر خطوة متكررة، ومش محتاج يبقى مبرمج.',
  CAST('["تحدد الخطوة اللي تستاهل الأتمتة","تبني مسار n8n وتطابق الناتج بالمصدر","تضيف خطوة ذكاء اصطناعي وبعدها مراجعة بشرية","تسلّم مشروع أتمتة وتشرح طريقة تشغيله"]' AS JSON),
  true, 70, NOW(3), NOW(3)
WHERE NOT EXISTS (SELECT 1 FROM `Course` WHERE `slug` = 'workflow-automation');

INSERT INTO `Lesson` (`id`, `courseId`, `position`, `title`, `isFree`)
SELECT 'lesson-workflow-1', c.`id`, 1, 'تحليل العملية قبل الأتمتة', true FROM `Course` c
WHERE c.`slug` = 'workflow-automation' AND NOT EXISTS (SELECT 1 FROM `Lesson` l WHERE l.`courseId` = c.`id` AND l.`position` = 1);

INSERT INTO `Lesson` (`id`, `courseId`, `position`, `title`, `isFree`)
SELECT 'lesson-workflow-2', c.`id`, 2, 'n8n من الأساس', false FROM `Course` c
WHERE c.`slug` = 'workflow-automation' AND NOT EXISTS (SELECT 1 FROM `Lesson` l WHERE l.`courseId` = c.`id` AND l.`position` = 2);

INSERT INTO `Lesson` (`id`, `courseId`, `position`, `title`, `isFree`)
SELECT 'lesson-workflow-3', c.`id`, 3, 'ربط الأدوات والطلبات', false FROM `Course` c
WHERE c.`slug` = 'workflow-automation' AND NOT EXISTS (SELECT 1 FROM `Lesson` l WHERE l.`courseId` = c.`id` AND l.`position` = 3);

INSERT INTO `Lesson` (`id`, `courseId`, `position`, `title`, `isFree`)
SELECT 'lesson-workflow-4', c.`id`, 4, 'خطوة الذكاء الاصطناعي والمراجعة', false FROM `Course` c
WHERE c.`slug` = 'workflow-automation' AND NOT EXISTS (SELECT 1 FROM `Lesson` l WHERE l.`courseId` = c.`id` AND l.`position` = 4);

INSERT INTO `Lesson` (`id`, `courseId`, `position`, `title`, `isFree`)
SELECT 'lesson-workflow-5', c.`id`, 5, 'تشغيل الأتمتة ومتابعة الخطأ', false FROM `Course` c
WHERE c.`slug` = 'workflow-automation' AND NOT EXISTS (SELECT 1 FROM `Lesson` l WHERE l.`courseId` = c.`id` AND l.`position` = 5);

INSERT INTO `Lesson` (`id`, `courseId`, `position`, `title`, `isFree`)
SELECT 'lesson-workflow-6', c.`id`, 6, 'مقدمة أتمتة الخطوات اليدوية', false FROM `Course` c
WHERE c.`slug` = 'workflow-automation' AND NOT EXISTS (SELECT 1 FROM `Lesson` l WHERE l.`courseId` = c.`id` AND l.`position` = 6);

INSERT INTO `Lesson` (`id`, `courseId`, `position`, `title`, `isFree`)
SELECT 'lesson-workflow-7', c.`id`, 7, 'المشروع النهائي', false FROM `Course` c
WHERE c.`slug` = 'workflow-automation' AND NOT EXISTS (SELECT 1 FROM `Lesson` l WHERE l.`courseId` = c.`id` AND l.`position` = 7);

UPDATE `Course` SET `summary` = 'اختبار يدوي ثم أتمتة بـ Selenium وPlaywright وCypress، مع TypeScript وتشغيل الاختبارات بعد كل تعديل، وتخرج بمشروع اختبار حقيقي.',
  `outcomes` = CAST('["تكتب Test Cases وتبلّغ عن الأخطاء","تختبر APIs بـ Postman","تأتمت واجهات الويب وتراجع إمكانية الوصول","تسلّم مشروع أتمتة وتشغّله بعد كل تعديل"]' AS JSON)
WHERE `slug` = 'qa-automation';

UPDATE `Course` SET `summary` = 'مسار علم البيانات لوحده: Python والإحصاء ونماذج التنبؤ الكلاسيكية والتجميع والتنبؤ عبر الوقت. مش تحليل تقارير، ومش كورس أدوات الذكاء الاصطناعي، ومن غير التعلّم العميق.',
  `outcomes` = CAST('["تتقن Python ومكتبات تحليل البيانات","تفهم الإحصاء اللي وراء النماذج","تبني وتقيّم نماذج تنبؤ كلاسيكية وتجميع وتنبؤ عبر الوقت، من غير التعلّم العميق","تسلّم مشروع بيانات كامل من البيانات الخام للاستنتاج"]' AS JSON)
WHERE `slug` = 'data-science';
