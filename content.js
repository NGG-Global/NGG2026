/* ---------- התוכן ----------
   להוספת פריט: שורה חדשה. m = חודש, d = יום, k = article / event / media, i = שם אייקון מתוך icons.js.
   by = מי, o = היכן, u = קישור (בלי קישור הפריט יוצג כאבן דרך בלבד).
   m:13 = פורסם ב-2026 ללא תאריך מדויק. */
const TM='TheMarker Labels', HP='HRportal';
const T='https://www.themarker.com/labels/', H='https://www.hrportal.co.il/', G='https://drive.google.com/file/d/', N='https://ngg-future-world-of-work.beehiiv.com/p/';
const DATA=[
{m:1,d:19,k:'article',i:'mountain',t:'ניהול על הקצה: פיתוח מנהלים בשנת 2026',by:'ניל"י גולדפיין, הילה טרוסמן פאר, ד"ר יוסי חלמיש',o:HP,u:H+'leadership-development/'},
{m:1,d:20,x:'ינואר',k:'article',i:'person-standing',t:'האנטומיה של העובד העתידי',by:'רן לפלר, ניל"י גולדפיין',o:HP,u:H+'bag/'},
{m:1,d:25,k:'article',i:'trending-up',t:'מאיצי צמיחה בארגונים כאוטיים',by:'ניל"י גולדפיין, עדי בירמן-פירר',o:TM,u:T+'hr/2026-01-25/ty-article-labels/0000019b-f431-d1e6-a99b-f6b1e5ad0000'},
{m:2,d:22,k:'event',i:'users',t:'ועידת ההון האנושי HRevolution',by:'ניל"י גולדפיין',o:'TheMarker',u:T+'conferences/2026-01-18/ty-article-conference-labels/0000019b-d02b-d54e-a3db-f62b54960000'},
{m:3,d:1,k:'article',i:'chess-knight',t:'משחק שחמט על לוח הכלכלה והמוח מאחורי הזזת הכלים',by:'ניל"י גולדפיין',o:TM,u:T+'hr/2026-03-01/ty-article-labels/0000019c-a900-db44-a1dd-ad4c1bb90000'},
{m:3,d:22,k:'article',i:'heart-pulse',t:'רגע של רגש: חוויית מטופל מבדלת בעידן ה-AI',by:'עדי בירמן-פירר, רינת מאיו',o:TM,u:T+'2026-03-22/ty-article-labels/0000019d-14ef-d82a-addd-54ffc66e0000'},
{m:4,d:12,k:'article',i:'shield',t:'ניהול הון אנושי בעולם של חירום מתמשך: מחוסן לאנטי-שביר',by:'ניל"י גולדפיין',o:HP,u:H+'anti_shavir/'},
{m:4,d:19,k:'article',i:'eye',t:'מודעות עצמית ככלי ניהול והובלה בעולם כאוטי',by:'ניל"י גולדפיין, טל פריבנר',o:HP,u:H+'ai-transformation-2/'},
{m:5,d:1,k:'article',i:'anchor',t:'בין שגרה לחירום: איך אפשר לצמוח גם בתקופות של אי ודאות',by:'ניל"י גולדפיין, גלי רז',o:'Heaven Yehuda',u:'https://www.heavenyehuda.com/article/may26-career-nili-gali'},
{m:5,d:6,k:'article',i:'compass',t:'מנהיגות ומודעות הלכה למעשה',by:'ניל"י גולדפיין, טל פריבנר',o:HP,u:H+'conscious-leadership/'},
{m:5,d:11,k:'event',i:'handshake',t:'כנס מחוברות אנושית בעידן ה-AI',by:'ניל"י גולדפיין',o:'בשיתוף SAP',u:'https://www.talprivner.co.il/kenes-2/'},
{m:5,d:24,k:'event',i:'graduation-cap',t:'יום עיון: ניהול ופיתוח ההון האנושי בארגוני חינוך',by:'ניל"י גולדפיין, הרצאת עוגן',o:'מכון מופ"ת',u:'https://mofet.macam.ac.il/event/24-5-2026/'},
{m:5,d:25,k:'article',i:'trees',t:'מחוץ לכיתה, בתוך החיים: למה למידה התנסותית היא מנוע הצמיחה של מנהלים',by:'ענבר שייר',o:HP,u:H+'learning-safari/'},
{m:6,d:9,k:'article',i:'puzzle',t:'כשה-AI פוגש את העסק: למה שימוש בכלי AI פשוט לא מספיק',by:'רן לפלר, איתי כהן',o:'ניוזלטר NGG, יוני',u:N+'new-post-4c8b',c:'למאמר בניוזלטר'},
{m:6,d:15,k:'article',i:'gem',t:'לא חסר AI, חסרה הנהלה שיודעת להפיק ממנו ערך',by:'רן לפלר, איתי כהן',o:TM,u:T+'2026-06-15/ty-article-labels/0000019e-ca6f-d7bd-addf-ee7f97ba0000'},
{m:6,d:16,k:'event',i:'globe',t:'האתר החדש של נירם גיתן עלה לאוויר',by:'קבוצת נירם גיתן',o:'nggconsult.com',u:'https://www.nggconsult.com/he/',c:'לכניסה לאתר'},
{m:6,d:23,k:'event',i:'traffic-cone',t:'וובינר: מדברים AI, נתקעים בהטמעה',by:'פיני טל, קרן כהן, אלי כורך, אור מלר, ניל"י גולדפיין',o:'סדרת עולם העבודה החדש',u:N+'new-post-cb53',c:'לחומרי הוובינר'},
{m:6,d:23,k:'article',i:'layers-2',t:'מודל דואלי למוכנות ארגונית',by:'ניל"י גולדפיין, רן לפלר',o:'מצגת מהוובינר',u:G+'16W1Oj8x1t7ankn05yVKqJwiwYKDEgNd5/view',c:'לצפייה במצגת'},
{m:7,d:1,k:'article',i:'binoculars',t:'יום מנהלים בספארי, בעיני משתתף',by:'בהנחיית ענבר שייר',o:'פוסט ב-LinkedIn',u:'https://www.linkedin.com/posts/roman-kaplun-86046a16_activity-7478135545639022594-AnJh',c:'לפוסט'},
{m:7,d:15,k:'article',i:'messages-square',t:'מהשטח: יום מנהלים מתוך תהליך הטמעת AI',by:'דורית בר יוסף, מלם תים',o:'פוסט ב-LinkedIn',u:'https://www.linkedin.com/posts/doritbaryosef_ai-leadership-changemanagement-ugcPost-7483253711314522112-k2v8/',c:'לפוסט'},
{m:7,d:25,k:'media',i:'refresh-cw',t:'בול בפוני: לומדים מחדש, איך נשארים רלוונטיים כשהידע מתיישן',by:'רן לפלר',o:'פודקאסט, פרק 133',u:'https://xn--4dbffo8box.xn--4dbrk0ce/podcast/podcast/%D7%A4%D7%A8%D7%A7-133-%D7%9C%D7%95%D7%9E%D7%93%D7%99%D7%9D-%D7%9E%D7%97%D7%93%D7%A9-%D7%90%D7%99%D7%9A-%D7%A0%D7%A9%D7%90%D7%A8%D7%99%D7%9D-%D7%A8%D7%9C%D7%95%D7%95%D7%A0%D7%98%D7%99%D7%99%D7%9D/'},
{m:7,d:26,k:'article',i:'hourglass',t:'הדירקטוריון נערך לבינה מלאכותית. מי נערך לאריכות חיים?',by:'ניל"י גולדפיין, רן לפלר',o:TM,u:T+'100years/2026-07-26/ty-article-labels/0000019f-9e2b-df92-a7ff-beabaa000000'},
{m:8,d:9,k:'article',i:'building-2',t:'הקומה השנייה של הטמעת AI',by:'רן לפלר',o:'פוסט ב-LinkedIn',u:'https://www.linkedin.com/posts/ran-lefler_%D7%94%D7%A7%D7%95%D7%9E%D7%94-%D7%94%D7%A9%D7%A0%D7%99%D7%99%D7%94-%D7%90%D7%A0%D7%97%D7%A0%D7%95-%D7%A8%D7%A6%D7%99%D7%9D-%D7%A2%D7%9C-%D7%A0%D7%95%D7%A9%D7%90-%D7%94%D7%98%D7%A2%D7%9E%D7%AA-ai-activity-7492178422094258176-i4Bv',c:'לפוסט'},
{m:8,d:22,k:'article',i:'scroll-text',t:'כשהשכל כבר לא מספיק: למה המנהיגות העסקית חוזרת לחוכמות עתיקות',by:'ניל"י גולדפיין, יובל בירמן',o:HP,u:H+'older-wisdom/'},
{m:8,d:26,k:'article',i:'alarm-clock',t:'הלקוח כבר לא מחכה לכם',by:'ניל"י גולדפיין, איתי כהן',o:TM,u:T+'havayatha/2026-08-26/ty-article-labels/000001a0-38f3-d936-a7ac-38ff3c3c0000'},
{m:9,d:8,k:'event',i:'sprout',t:'וובינר: ממודעות לאימוץ, איך הופכים את 2027 לשנת הערך',by:'ליאור פרנקל, תמר ויצמן, עידן דנברג, מיכל ברלגוסקי, רן לפלר, ניל"י גולדפיין',o:'סדרת עולם העבודה החדש',u:N+'sept-sum',c:'לחומרי הוובינר'},
{m:9,d:8,k:'article',i:'presentation',t:'ממודעות לאימוץ: המצגת המלווה',by:'רן לפלר, ניל"י גולדפיין',o:'מצגת מהוובינר',u:G+'1I5r_FGwfp6totRMkGMCGPtRFtrPzjtNh/view',c:'לצפייה במצגת'},
{m:10,d:12,k:'event',i:'bot',t:'NEXUS 2026: המנהל האג\'נטי, המנהלים נכנסים למגרש',by:'רן לפלר, אור מלר',o:'פ.א.י, פיתוח ארגוני ישראל',u:'https://www.pai-net.org.il/nexus2026-program'},
{m:10,d:18,k:'article',i:'cpu',t:'ארגון הסייבורג: ארגונים משנים את פניהם לתמיד',by:'רם יאולוס',o:'HRportal, פורסם לראשונה ב-2018',u:H+'cyborg-organization/'},
{m:10,d:18,k:'article',i:'map',t:'מפת מוכנות ארגונית ליישום בינה מלאכותית',by:'מיכל ברלגוסקי',o:'ניוזלטר NGG, אוקטובר',u:N+'2027',c:'למאמר בניוזלטר'},
{m:10,d:21,k:'event',i:'target',t:'HRI 2026: From AI Tools to Real Impact',by:'עדי בירמן-פירר, איתי כהן, רן לפלר, ניל"י גולדפיין',o:'HRus, כפר המכביה',u:'https://con.hrus.co.il/hri-2026/'},
{m:12,d:3,k:'article',i:'message-circle-question-mark',t:'הערך של השאלה: על חשיבה, מאמץ ובינה מלאכותית',by:'דור ודעי',o:'מאמר NGG',u:G+'15O5jAN6UogHnqbiEERKIbC7lZfzT81ub/view'},
{m:12,d:3,k:'article',i:'ruler',t:'למדוד זה לא לדעת: איך הופכים סקר ארגוני להחלטה',by:'נועה ליבושור',o:'מאמר NGG',u:G+'1gFaSSKl8I3a80tYKCkfmMxMIMcaxFLyG/view'},
{m:12,d:9,k:'media',i:'popcorn',t:'פופקורן: תפסיקו לפחד לנענע את המנהלים',by:'ניל"י גולדפיין, ליאור פרנקל',o:'פודקאסט, פרק 465',u:'https://youtu.be/JK9QAm2Q10s'},
{m:12,d:24,k:'event',i:'palette',t:'חמישים גוונים של הטמעה, בכנס הלמידה והפיתוח הארגוני',by:'ענבר שייר, ד"ר תהילה שוורץ אלטשולר, אור מלר, ניל"י גולדפיין',o:'HRus, כפר המכביה',u:'https://www.hrus.co.il/DRAFTing2026/'},
{m:12,d:28,k:'event',i:'ship-wheel',t:'להחזיק את ההגה כשכביש המציאות משתנה',by:'ניל"י גולדפיין',o:'סיליקון קלאב, פורום מנכ"לי ההייטק',u:'https://siliconclub.co.il/?CategoryID=1698'},
{m:12,d:29,k:'article',i:'lightbulb',t:'הארגונים המסורתיים חייבים להמציא את עצמם מחדש',by:'ניל"י גולדפיין, עדי בירמן-פירר',o:TM,u:T+'hightech2026/2026-12-29/ty-article-labels/000001a2-c172-da91-afeb-e9ff702f0000'},
{m:13,d:1,k:'media',i:'tornado',t:'מנהלים שמשגשגים בכאוס',by:'רן לפלר, טוני ערד פליק',o:'From Manager to Leader, פרק 89',u:'https://tonyaradfelik.com/podcast/%D7%9E%D7%A0%D7%94%D7%9C%D7%99%D7%9D-%D7%A9%D7%9E%D7%A9%D7%92%D7%A9%D7%92%D7%99%D7%9D-%D7%91%D7%9B%D7%90%D7%95%D7%A1-%D7%A4%D7%A8%D7%A7-89-%D7%A8%D7%9F-%D7%9C%D7%A4%D7%9C%D7%A8/'},
{m:13,d:2,k:'media',i:'fingerprint-pattern',t:'מוכנות אנושית בעידן הטכנולוגי',by:'רן לפלר',o:'למצוא את הפלוס, פרק 73',u:'https://www.youtube.com/watch?v=rlI10nJnst8'}
];
