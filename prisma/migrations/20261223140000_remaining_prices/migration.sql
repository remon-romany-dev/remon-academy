UPDATE `Course` SET `priceEgp` = 14000, `listPriceEgp` = 16000 WHERE `slug` = 'digital-marketing';
UPDATE `Course` SET `priceEgp` = 13000, `listPriceEgp` = 15000 WHERE `slug` = 'data-science';
UPDATE `Course` SET `priceEgp` = 17000, `listPriceEgp` = 19000 WHERE `slug` = 'fullstack-angular-dotnet';
UPDATE `Course` SET `priceEgp` = 17000, `listPriceEgp` = 19000 WHERE `slug` = 'fullstack-react-dotnet';
UPDATE `Course` SET `priceEgp` = 12000, `listPriceEgp` = 14000 WHERE `slug` = 'backend-java';
UPDATE `Course` SET `priceEgp` = 12500, `listPriceEgp` = 14500 WHERE `slug` = 'qa-automation';
UPDATE `Course` SET `priceEgp` = 11000, `listPriceEgp` = 13000 WHERE `slug` = 'graphic-design';
UPDATE `Course` SET `priceEgp` = 17900, `listPriceEgp` = 19900 WHERE `slug` = 'ai-machine-learning';
UPDATE `Course` SET `priceEgp` = 7000, `listPriceEgp` = 8000 WHERE `slug` = 'social-media-marketing';
UPDATE `Course` SET `priceEgp` = 7000, `listPriceEgp` = 8000 WHERE `slug` = 'ads-seo';
UPDATE `Lesson` l JOIN `Course` c ON c.`id` = l.`courseId` SET l.`position` = 7 WHERE c.`slug` = 'ads-seo' AND l.`position` = 6 AND NOT EXISTS (SELECT 1 FROM (SELECT l2.`courseId` FROM `Lesson` l2 JOIN `Course` c2 ON c2.`id` = l2.`courseId` WHERE c2.`slug` = 'ads-seo' AND l2.`title` = 'الظهور في إجابات الذكاء الاصطناعي') x);
UPDATE `Lesson` l JOIN `Course` c ON c.`id` = l.`courseId` SET l.`position` = 6 WHERE c.`slug` = 'ads-seo' AND l.`position` = 5 AND NOT EXISTS (SELECT 1 FROM (SELECT l2.`courseId` FROM `Lesson` l2 JOIN `Course` c2 ON c2.`id` = l2.`courseId` WHERE c2.`slug` = 'ads-seo' AND l2.`title` = 'الظهور في إجابات الذكاء الاصطناعي') x);
UPDATE `Lesson` l JOIN `Course` c ON c.`id` = l.`courseId` SET l.`position` = 5 WHERE c.`slug` = 'ads-seo' AND l.`position` = 4 AND NOT EXISTS (SELECT 1 FROM (SELECT l2.`courseId` FROM `Lesson` l2 JOIN `Course` c2 ON c2.`id` = l2.`courseId` WHERE c2.`slug` = 'ads-seo' AND l2.`title` = 'الظهور في إجابات الذكاء الاصطناعي') x);
INSERT INTO `Lesson` (`id`, `courseId`, `position`, `title`, `isFree`)
SELECT CONCAT('ads-ai-', c.`id`), c.`id`, 4, 'الظهور في إجابات الذكاء الاصطناعي', false FROM `Course` c
WHERE c.`slug` = 'ads-seo' AND NOT EXISTS (SELECT 1 FROM (SELECT l2.`courseId` FROM `Lesson` l2 JOIN `Course` c2 ON c2.`id` = l2.`courseId` WHERE c2.`slug` = 'ads-seo' AND l2.`title` = 'الظهور في إجابات الذكاء الاصطناعي') x);
