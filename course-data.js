const courseStructure = [
    {
        id: 0, title: "חלק 0: יסודות המחשוב ותכנות", theory: 90, practice: 10,
        lessons: [
            { id: 1, title: "מה זה אפליקציה ואיך היא עובדת?" },
            { id: 2, title: "מושגי יסוד בתכנות - משתנים, פונקציות ותנאים" },
            { id: 3, title: "מבוא לשפת Dart - השפה שמאחורי Flutter" },
            { id: 4, title: "מכינים את סביבת העבודה - התקנה והגדרות" }
        ]
    },
    {
        id: 1, title: "חלק א: יסודות Flutter", theory: 85, practice: 15,
        lessons: [
            { id: 5, title: "מה זה Flutter ולמה הוא שונה?" },
            { id: 6, title: "ארכיטקטורת Flutter - איך הכל עובד" },
            { id: 7, title: "הבנת Widgets - אבני הבניין" },
            { id: 8, title: "סוגי Widgets - Stateless vs Stateful" },
            { id: 9, title: "מערכת ה-Layout" },
            { id: 10, title: "Material Design ו-Cupertino" }
        ]
    },
    {
        id: 2, title: "חלק ב: Firebase והענן", theory: 70, practice: 30,
        lessons: [
            { id: 11, title: "מה זה שרת ומה זה ענן?" },
            { id: 12, title: "Firebase - המבנה והשירותים" },
            { id: 13, title: "Firestore Database" },
            { id: 14, title: "Firebase Authentication" },
            { id: 15, title: "Firebase Storage" }
        ]
    },
    {
        id: 3, title: "חלק ג: שילוב Flutter ו-Firebase", theory: 60, practice: 40,
        lessons: [
            { id: 16, title: "חיבור Flutter ל-Firebase" },
            { id: 17, title: "קריאה וכתיבה ל-Firestore" },
            { id: 18, title: "ניהול משתמשים והרשאות" }
        ]
    },
    {
        id: 4, title: "חלק ד: בניית אפליקציה מלאה", theory: 50, practice: 50,
        lessons: [
            { id: 19, title: "תכנון אפליקציה - מהרעיון למבנה" },
            { id: 20, title: "State Management" },
            { id: 21, title: "ארכיטקטורת אפליקציה נכונה" },
            { id: 22, title: "אינטגרציה מלאה" },
            { id: 23, title: "בדיקות ואבטחת איכות" },
            { id: 24, title: "אופטימיזציה וביצועים" },
            { id: 25, title: "הכנה לפרסום" }
        ]
    }
];

const lessonsData = {
    1: {
        sections: [
            { type: 'intro', title: 'מה נלמד היום?', items: ['מהי אפליקציה ומדוע אנחנו משתמשים בהן', 'ההבדל בין אפליקציה לאתר', 'מערכות הפעלה - אנדרואיד ו-iOS', 'כיצד אפליקציה מתקשרת עם החומרה'] },
            { type: 'theory', title: 'מהי אפליקציה?', content: 'אפליקציה (Application) היא תוכנת מחשב שנועדה לבצע משימה ספציפית עבור המשתמש.\n\nנחשוב על זה כך: המחשב הוא כמו מטבח מאובזר. מערכת ההפעלה היא התשתית - הכיריים, המקרר, השולחן. האפליקציות הן הכלים שאנחנו משתמשים בהם - אחד לצ\'אט (WhatsApp), אחר לניווט (Waze), ועוד אחד להזמנת אוכל (Wolt).' },
            { type: 'note', content: 'אפליקציה היא תוכנה ספציפית שפותרת בעיה או מספקת שירות. היא משתמשת במחשב אבל לא מנהלת אותו.' },
            { type: 'theory', title: 'אפליקציה מול אתר - מה ההבדל?', content: 'אתר אינטרנט:\n• נפתח בדפדפן\n• נגיש מכל מכשיר\n• תלוי באינטרנט כל הזמן\n\nאפליקציה:\n• מותקנת על המכשיר\n• עובדת ישירות עם החומרה\n• יכולה לעבוד גם ללא אינטרנט\n• מהירה וחלקה יותר' },
            { type: 'example', title: 'WhatsApp - אתר מול אפליקציה', items: ['האפליקציה שולחת התראות גם כשהיא סגורה', 'האפליקציה ניגשת למצלמה ישירות', 'האפליקציה שומרת הודעות בטלפון', 'האפליקציה זורמת חלק יותר'] },
            { type: 'code', title: 'דוגמת קוד ראשונה', code: "// זו הודעה למתכנת\nText('שלום עולם!')", explanation: 'שורה אחת שמציגה טקסט על המסך!' },
            { type: 'quiz', question: 'מה ההבדל העיקרי בין אפליקציה לאתר?', options: ['אפליקציה מותקנת ועובדת ישירות עם החומרה', 'אתר מהיר יותר', 'אין הבדל', 'אפליקציה דורשת אינטרנט תמיד'], correct: 0 }
        ],
        homework: ['פתח 3 אפליקציות וזהה רכיבים', 'חשוב על אפליקציה שתרצה לבנות', 'השלם: ההבדל בין אפליקציה לאתר הוא...']
    },
    2: {
        sections: [
            { type: 'intro', title: 'מה נלמד?', items: ['משתנים - שמירת מידע', 'פונקציות - ביצוע פעולות', 'תנאים - קבלת החלטות'] },
            { type: 'theory', title: 'משתנים', content: 'משתנה (Variable) הוא כמו קופסה ששומרת מידע.\n\nדמיינו קופסה עם מדבקה "מספר טלפון של דני" ובפנים פתק עם 054-1234567.\n\nסוגי משתנים:\n• int - מספר שלם (5, 42, -10)\n• double - מספר עשרוני (3.14, 98.6)\n• String - טקסט ("שלום")\n• bool - אמת/שקר (true/false)' },
            { type: 'code', title: 'דוגמאות משתנים', code: "int age = 25;\nString name = 'דני';\nbool isLoggedIn = true;\ndouble temp = 36.6;", explanation: 'כל שורה יוצרת משתנה עם שם, סוג וערך' },
            { type: 'theory', title: 'פונקציות', content: 'פונקציה (Function) היא כמו מתכון.\n\nיש לה:\n• שם\n• חומרים (פרמטרים)\n• הוראות (קוד)\n• תוצר (ערך מוחזר)' },
            { type: 'code', title: 'דוגמת פונקציה', code: "String sayHello(String name) {\n  return 'שלום ' + name;\n}\n\n// שימוש\nString greeting = sayHello('דני');", explanation: 'פונקציה שמקבלת שם ומחזירה ברכה' },
            { type: 'theory', title: 'תנאים', content: 'תנאי הוא משפט "אם-אז".\n\nאם יורד גשם → קח מטריה\nאחרת → לך בלי' },
            { type: 'code', title: 'דוגמת תנאי', code: "int age = 20;\n\nif (age >= 18) {\n  print('מבוגר');\n} else {\n  print('קטין');\n}", explanation: 'בודק אם מבוגר או קטין' },
            { type: 'quiz', question: 'איזה סוג משתנה לשם משתמש?', options: ['int', 'String', 'bool', 'double'], correct: 1 }
        ],
        homework: ['זהה משתנים באפליקציית מזג אוויר', 'חשוב על 3 פונקציות לאפליקציית הודעות', 'כתוב 3 תנאים מהחיים']
    },
    3: {
        sections: [
            { type: 'intro', title: 'Dart - שפת Flutter', items: ['מהי שפת תכנות', 'למה Dart?', 'מבנה בסיסי', 'סוגי נתונים'] },
            { type: 'theory', title: 'מהי שפת תכנות?', content: 'שפת תכנות היא שפה שמאפשרת לתקשר עם המחשב.\n\nכשם שיש אנגלית, עברית, ערבית - יש Python, JavaScript, Dart.\n\nכל שפה מתאימה למשימות שונות.' },
            { type: 'theory', title: 'למה Dart?', content: 'Dart פותחה על ידי גוגל במיוחד לפיתוח אפליקציות.\n\nיתרונות:\n• מהירה מאוד\n• קלה ללמידה\n• תחביר ברור\n• מודרנית' },
            { type: 'code', title: 'מבנה בסיסי', code: "void main() {\n  print('Hello World');\n}", explanation: 'main() היא נקודת הכניסה - כאן הקוד מתחיל' },
            { type: 'theory', title: 'סוגי נתונים ב-Dart', content: 'סוגים בסיסיים:\n• int, double - מספרים\n• String - טקסט\n• bool - אמת/שקר\n• List - רשימה\n• Map - מילון (מפתח-ערך)' },
            { type: 'code', title: 'דוגמאות', code: "int age = 25;\nString name = 'דני';\nList<String> colors = ['אדום', 'כחול'];\nMap<String, int> scores = {'דני': 95};", explanation: 'שימוש בסוגים שונים' },
            { type: 'quiz', question: 'מה תפקיד main()?', options: ['מציג טקסט', 'נקודת הכניסה לתוכנית', 'יוצר משתנה', 'שומר קובץ'], correct: 1 }
        ],
        homework: ['למד את ההבדל בין List ו-Map', 'כתוב תוכנית Dart פשוטה', 'התנסה ב-DartPad באינטרנט']
    },
    4: {
        sections: [
            { type: 'intro', title: 'הכנת סביבת העבודה', items: ['מהו IDE', 'התקנת Flutter SDK', 'התקנת עורך קוד', 'יצירת פרויקט ראשון'] },
            { type: 'theory', title: 'מהו IDE?', content: 'IDE (Integrated Development Environment) הוא תוכנה לכתיבת קוד.\n\nזה כמו Microsoft Word, אבל לקוד במקום מסמכים.\n\nIDEs פופולריים:\n• Visual Studio Code - קל ומהיר\n• Android Studio - מלא ועוצמתי' },
            { type: 'theory', title: 'מה נצטרך?', content: '1. Flutter SDK - הכלים הבסיסיים\n2. Android Studio או VS Code\n3. Android SDK - לפיתוח אנדרואיד\n4. אמולטור - סימולטור טלפון' },
            { type: 'note', content: 'ההתקנה לוקחת זמן אבל נעשית פעם אחת בלבד. אחרי זה הכל מוכן!' },
            { type: 'theory', title: 'תהליך ההתקנה', content: 'שלב 1: הורד Flutter מ-flutter.dev\nשלב 2: התקן VS Code\nשלב 3: התקן תוסף Flutter ב-VS Code\nשלב 4: הרץ flutter doctor' },
            { type: 'code', title: 'בדיקת התקנה', code: "flutter doctor", explanation: 'פקודה זו בודקת שהכל מותקן נכון' },
            { type: 'code', title: 'יצירת פרויקט', code: "flutter create my_first_app\ncd my_first_app\nflutter run", explanation: 'יוצר ומריץ פרויקט ראשון' },
            { type: 'quiz', question: 'מה עושה flutter doctor?', options: ['יוצר אפליקציה', 'בודק את ההתקנה', 'מריץ אפליקציה', 'מוחק קבצים'], correct: 1 }
        ],
        homework: ['התקן Flutter במחשב שלך', 'צור פרויקט ראשון', 'הרץ אותו באמולטור']
    },
    5: {
        sections: [
            { type: 'intro', title: 'מהו Flutter?', items: ['הגדרת Framework', 'Cross-Platform', 'Hot Reload', 'מי משתמש ב-Flutter'] },
            { type: 'theory', title: 'מהו Framework?', content: 'Framework הוא מערכת כלים מוכנה.\n\nבמקום לכתוב הכל מאפס, אנחנו משתמשים בכלים מוכנים.\n\nכמו להשתמש בערכת לגו במקום לייצר כל לבנה.' },
            { type: 'theory', title: 'Cross-Platform - קוד אחד, שתי פלטפורמות', content: 'היתרון הגדול של Flutter:\n\nכותבים קוד פעם אחת → רץ באנדרואיד וב-iOS!\n\nזה חוסך:\n• זמן פיתוח\n• כסף\n• מאמץ תחזוקה' },
            { type: 'note', content: 'לפני Flutter היה צריך לכתוב אפליקציה פעמיים - פעם לאנדרואיד ופעם ל-iOS. Flutter פותר את זה!' },
            { type: 'theory', title: 'Hot Reload - שינויים מיידיים', content: 'משנים קוד → רואים את השינוי מיד!\n\nבלי לסגור ולפתוח את האפליקציה.\n\nזה חוסך שעות בפיתוח.' },
            { type: 'example', title: 'מי משתמש ב-Flutter?', items: ['גוגל - Google Ads, Google Pay', 'אליבאבא - אחת מגדולות העולם', 'BMW - אפליקציית הרכב', 'אלפי סטארטאפים'] },
            { type: 'quiz', question: 'מה היתרון של Cross-Platform?', options: ['קוד אחד לשתי פלטפורמות', 'מהיר יותר', 'יותר זול להתקין', 'צריך פחות זיכרון'], correct: 0 }
        ],
        homework: ['חקור אפליקציות שנבנו ב-Flutter', 'קרא על ההיסטוריה של Flutter', 'השווה ל-React Native']
    },
    6: {
        sections: [
            { type: 'intro', title: 'ארכיטקטורת Flutter', items: ['שכבות Flutter', 'Rendering Engine', 'מחזור חיים', 'Skia'] },
            { type: 'theory', title: 'שלוש השכבות', content: 'Flutter מורכב משלוש שכבות:\n\n1. Framework - החלק שאיתו אנחנו עובדים\n2. Engine - מתרגם את הקוד לפעולות\n3. Embedder - מדבר עם מערכת ההפעלה' },
            { type: 'theory', title: 'Rendering Engine - איך Flutter מציג גרפיקה', content: 'Flutter משתמש ב-Skia - מנוע גרפיקה מהיר.\n\nSkia מציר כל פיקסל בעצמו.\n\nזו הסיבה ש-Flutter כל כך מהיר וחלק!' },
            { type: 'note', content: 'בניגוד לטכנולוגיות אחרות, Flutter לא משתמש ברכיבים מקוריים של המערכת - הוא מציר הכל בעצמו!' },
            { type: 'theory', title: 'מחזור חיים של אפליקציה', content: '1. משתמש לוחץ על אייקון\n2. מערכת ההפעלה טוענת את האפליקציה\n3. Flutter מאתחל\n4. main() מתחיל לרוץ\n5. האפליקציה מוצגת' },
            { type: 'quiz', question: 'מה תפקיד ה-Engine?', options: ['מציג את המסך', 'מתרגם קוד לפעולות', 'שומר נתונים', 'מתקשר עם שרת'], correct: 1 }
        ],
        homework: ['קרא על Skia', 'צייר דיאגרמה של שכבות Flutter', 'הבן את הזרימה מקוד למסך']
    },
    7: {
        sections: [
            { type: 'intro', title: 'Widgets - אבני הבניין', items: ['מהו Widget', 'עץ Widgets', 'הכל הוא Widget', 'דוגמאות'] },
            { type: 'theory', title: 'מהו Widget?', content: 'Widget הוא כל רכיב באפליקציה.\n\nכפתור? Widget.\nטקסט? Widget.\nתמונה? Widget.\nהמסך כולו? גם Widget!\n\nכמו לבני לגו - בונים דברים גדולים מחלקים קטנים.' },
            { type: 'note', content: 'ב-Flutter הכל הוא Widget! גם דברים שלא רואים כמו Padding (מרווח) או Center (מרכוז).' },
            { type: 'theory', title: 'עץ Widgets', content: 'Widgets מאורגנים בהירארכיה - כמו עץ משפחה.\n\nיש Widget הורה → יש לו ילדים → לילדים יש ילדים שלהם.\n\nכך נבנית כל אפליקציה!' },
            { type: 'code', title: 'דוגמת Widget פשוט', code: "Text('שלום!')", explanation: 'זהו Widget שמציג טקסט' },
            { type: 'code', title: 'Widgets מקוננים', code: "Center(\n  child: Text('במרכז'),\n)", explanation: 'Center מרכז את ה-Text' },
            { type: 'quiz', question: 'מה זה Widget?', options: ['רק כפתורים', 'כל רכיב באפליקציה', 'רק דברים שרואים', 'רק מסכים'], correct: 1 }
        ],
        homework: ['פתח אפליקציה וספור כמה Widgets יש', 'צייר עץ Widgets של מסך פשוט', 'למד על Widgets נפוצים']
    },
    8: {
        sections: [
            { type: 'intro', title: 'Stateless vs Stateful', items: ['מהו State', 'Stateless Widget', 'Stateful Widget', 'מתי להשתמש'] },
            { type: 'theory', title: 'מהו State (מצב)?', content: 'State הוא המידע שהאפליקציה זוכרת.\n\nכמו מונה:\n• המספר הנוכחי הוא ה-State\n• כשלוחצים, ה-State משתנה\n• המסך מתעדכן' },
            { type: 'theory', title: 'Stateless Widget', content: 'Widget שלא משתנה.\n\nכמו תמונה או טקסט קבוע.\n\nפעם אחת נוצר → לא משתנה יותר.' },
            { type: 'code', title: 'דוגמת Stateless', code: "class MyText extends StatelessWidget {\n  Widget build(BuildContext context) {\n    return Text('קבוע');\n  }\n}", explanation: 'טקסט שלא משתנה לעולם' },
            { type: 'theory', title: 'Stateful Widget', content: 'Widget שיכול להשתנות.\n\nכמו מונה, טופס, רשימה שמתעדכנת.\n\nיש לו setState() - פונקציה שמעדכנת את המסך.' },
            { type: 'code', title: 'דוגמת Stateful', code: "class Counter extends StatefulWidget {\n  _CounterState createState() => _CounterState();\n}\n\nclass _CounterState extends State<Counter> {\n  int count = 0;\n  \n  Widget build(BuildContext context) {\n    return Text('$count');\n  }\n}", explanation: 'מונה שיכול להשתנות' },
            { type: 'quiz', question: 'מתי נשתמש ב-Stateful?', options: ['תמונה קבועה', 'מונה שמשתנה', 'טקסט שלא משתנה', 'אייקון'], correct: 1 }
        ],
        homework: ['צור Stateless Widget פשוט', 'צור Stateful Widget עם מונה', 'הבן מתי להשתמש בכל אחד']
    },
    9: {
        sections: [
            { type: 'intro', title: 'מערכת Layout', items: ['Constraints', 'Column & Row', 'Stack', 'Container'] },
            { type: 'theory', title: 'איך Flutter מחליט איפה לשים Widgets?', content: 'Flutter משתמש במערכת Constraints.\n\nConstraints = אילוצים - כמה מקום יש?\n\nההורה אומר לילד: "יש לך כל כך מקום"\nהילד אומר להורה: "אני לוקח כל כך"' },
            { type: 'note', content: 'זכור: Constraints go down, Sizes go up! זו הכלל הזהב של Layout ב-Flutter.' },
            { type: 'theory', title: 'Column - עמודה', content: 'מסדר Widgets אחד מתחת לשני.\n\nכמו רשימת קניות - פריט אחרי פריט.' },
            { type: 'code', title: 'Column', code: "Column(\n  children: [\n    Text('ראשון'),\n    Text('שני'),\n    Text('שלישי'),\n  ],\n)", explanation: 'שלושה טקסטים אחד מתחת לשני' },
            { type: 'theory', title: 'Row - שורה', content: 'מסדר Widgets אחד ליד השני.\n\nכמו כפתורים בשורה.' },
            { type: 'code', title: 'Row', code: "Row(\n  children: [\n    Icon(Icons.home),\n    Icon(Icons.search),\n    Icon(Icons.person),\n  ],\n)", explanation: 'שלושה אייקונים בשורה' },
            { type: 'quiz', question: 'מה עושה Column?', options: ['מסדר בשורה', 'מסדר בעמודה', 'מרכז', 'מחביא'], correct: 1 }
        ],
        homework: ['צור Column עם 5 Widgets', 'צור Row עם אייקונים', 'שלב Column ו-Row']
    },
    10: {
        sections: [
            { type: 'intro', title: 'Material Design ו-Cupertino', items: ['Material Design', 'Cupertino', 'ההבדלים', 'Themes'] },
            { type: 'theory', title: 'Material Design - עיצוב אנדרואיד', content: 'שפת העיצוב של גוגל.\n\nWidgets:\n• AppBar - סרגל עליון\n• FloatingActionButton - כפתור עגול\n• Card - כרטיסייה\n• Drawer - תפריט צד' },
            { type: 'code', title: 'Material App', code: "MaterialApp(\n  home: Scaffold(\n    appBar: AppBar(title: Text('האפליקציה שלי')),\n    body: Center(child: Text('שלום')),\n  ),\n)", explanation: 'אפליקציה בסיסית עם Material Design' },
            { type: 'theory', title: 'Cupertino - עיצוב iOS', content: 'שפת העיצוב של אפל.\n\nWidgets:\n• CupertinoNavigationBar\n• CupertinoButton\n• CupertinoActivityIndicator' },
            { type: 'note', content: 'אפשר לשלב בין Material ו-Cupertino באותה אפליקציה! Flutter נותן גמישות מלאה.' },
            { type: 'quiz', question: 'Material Design זה של...?', options: ['אפל', 'גוגל', 'מיקרוסופט', 'פייסבוק'], correct: 1 }
        ],
        homework: ['צור אפליקציה עם Material Design', 'נסה Cupertino Widgets', 'השווה בין השניים']
    },
    11: {
        sections: [
            { type: 'intro', title: 'מה זה שרת וענן?', items: ['הגדרת שרת', 'מהו ענן (Cloud)', 'Client-Server', 'למה צריכים שרת'] },
            { type: 'theory', title: 'מהו שרת?', content: 'שרת הוא מחשב שרץ כל הזמן.\n\nהוא:\n• מאחסן מידע\n• עונה לבקשות\n• מנהל משתמשים\n• תמיד זמין (24/7)' },
            { type: 'theory', title: 'מהו ענן (Cloud)?', content: 'ענן הוא שרתים של חברות גדולות.\n\nבמקום לקנות שרת משלך → משתמש בשרת של גוגל/אמזון.\n\nכמו להשכיר דירה במקום לקנות בית.' },
            { type: 'note', content: 'למה לא לשמור הכל בטלפון? כי אז כל משתמש יראה רק את המידע שלו, ולא יוכל לשתף עם אחרים!' },
            { type: 'theory', title: 'מודל Client-Server', content: 'Client = האפליקציה בטלפון\nServer = המחשב בענן\n\nהאפליקציה שולחת בקשה → השרת עונה\n\nכמו להזמין פיצה:\nאתה מזמין (Client) → המסעדה מכינה (Server)' },
            { type: 'quiz', question: 'למה צריכים שרת?', options: ['לשמור מידע משותף', 'להאיץ את הטלפון', 'לחסוך סוללה', 'לשפר גרפיקה'], correct: 0 }
        ],
        homework: ['הבן את ההבדל בין Client ל-Server', 'חקור ספקי ענן', 'למד מהו API']
    },
    12: {
        sections: [
            { type: 'intro', title: 'Firebase - פלטפורמת Backend', items: ['מהו BaaS', 'שירותי Firebase', 'Firebase Console', 'למה Firebase'] },
            { type: 'theory', title: 'מהו Firebase?', content: 'Firebase הוא BaaS - Backend as a Service.\n\nשרת מוכן של גוגל שאנחנו רק משתמשים בו.\n\nלא צריך:\n• לקנות שרת\n• לתחזק שרת\n• לדאוג לאבטחה\n\nהכל מוכן!' },
            { type: 'theory', title: 'שירותי Firebase', content: 'Firestore - מסד נתונים\nAuthentication - הזדהות\nStorage - אחסון קבצים\nCloud Functions - קוד בענן\nAnalytics - סטטיסטיקות\nCrash Reporting - דיווח תקלות' },
            { type: 'note', content: 'Firebase מתעדכן בזמן אמת! שינוי במסד הנתונים → כל המשתמשים רואים מיד!' },
            { type: 'example', title: 'איפור משתמש ב-Firebase?', items: ['אפליקציות צ\'אט - עדכונים בזמן אמת', 'משחקים - ניקוד משותף', 'רשתות חברתיות - פוסטים ותגובות', 'אפליקציות מסחר'] },
            { type: 'quiz', question: 'מה זה BaaS?', options: ['Backend מוכן', 'תוכנת עיצוב', 'שפת תכנות', 'מסד נתונים'], correct: 0 }
        ],
        homework: ['צור חשבון Firebase', 'סייר ב-Firebase Console', 'קרא על התמחור']
    },
    13: {
        sections: [
            { type: 'intro', title: 'Firestore Database', items: ['מהו מסד נתונים', 'Collections & Documents', 'Fields', 'Queries'] },
            { type: 'theory', title: 'מהו מסד נתונים?', content: 'מקום מאורגן לשמור מידע.\n\nכמו ארכיון:\n• תיקיות (Collections)\n• קבצים (Documents)\n• פרטים בכל קובץ (Fields)' },
            { type: 'theory', title: 'מבנה Firestore', content: 'Collections → Documents → Fields\n\nדוגמה:\nusers/\n  דני/\n    name: "דני כהן"\n    age: 25\n  שרה/\n    name: "שרה לוי"\n    age: 30' },
            { type: 'note', content: 'Firestore הוא NoSQL - אין טבלאות קשיחות. כל Document יכול להיות שונה!' },
            { type: 'code', title: 'שמירת נתונים', code: "// שמירה\nFirebaseFirestore.instance\n  .collection('users')\n  .doc('dani')\n  .set({\n    'name': 'דני',\n    'age': 25\n  });", explanation: 'יוצר משתמש חדש' },
            { type: 'code', title: 'קריאת נתונים', code: "// קריאה\nvar doc = await FirebaseFirestore.instance\n  .collection('users')\n  .doc('dani')\n  .get();\n\nprint(doc.data());", explanation: 'מקבל את פרטי המשתמש' },
            { type: 'quiz', question: 'מה זה Document?', options: ['תיקייה', 'שדה', 'קובץ עם נתונים', 'טבלה'], correct: 2 }
        ],
        homework: ['צור Firestore Database', 'הוסף Collection ראשון', 'שמור Document לדוגמה']
    },
    14: {
        sections: [
            { type: 'intro', title: 'Firebase Authentication', items: ['למה הזדהות', 'שיטות הזדהות', 'UID & Token', 'Security'] },
            { type: 'theory', title: 'למה צריכים הזדהות?', content: 'כדי לדעת:\n• מי המשתמש?\n• מה הוא מורשה לראות?\n• מה הוא מורשה לעשות?\n\nכל משתמש רואה את המידע שלו בלבד!' },
            { type: 'theory', title: 'שיטות הזדהות', content: 'Email/Password - הקלאסית\nGoogle Sign-In - חשבון גוגל\nFacebook Login - חשבון פייסבוק\nPhone - קוד ב-SMS\nAnonymous - אנונימי זמני' },
            { type: 'code', title: 'רישום משתמש', code: "await FirebaseAuth.instance\n  .createUserWithEmailAndPassword(\n    email: 'dani@example.com',\n    password: 'password123'\n  );", explanation: 'יוצר משתמש חדש' },
            { type: 'code', title: 'כניסה', code: "await FirebaseAuth.instance\n  .signInWithEmailAndPassword(\n    email: 'dani@example.com',\n    password: 'password123'\n  );", explanation: 'משתמש קיים נכנס' },
            { type: 'note', content: 'סיסמאות נשמרות מוצפנות! Firebase לעולם לא רואה את הסיסמה שלך.' },
            { type: 'quiz', question: 'מה זה UID?', options: ['סיסמה', 'מזהה ייחודי', 'כתובת מייל', 'קוד SMS'], correct: 1 }
        ],
        homework: ['הפעל Authentication בפרויקט', 'צור משתמש ראשון', 'נסה להתחבר']
    },
    15: {
        sections: [
            { type: 'intro', title: 'Firebase Storage', items: ['אחסון קבצים', 'Upload & Download', 'Metadata', 'Storage Rules'] },
            { type: 'theory', title: 'למה Storage?', content: 'Firestore טוב לטקסט ומספרים.\n\nאבל תמונות? סרטונים? מסמכים?\n\nלזה צריכים Storage - כמו Dropbox בענן!' },
            { type: 'theory', title: 'מבנה Storage', content: 'תיקיות ברירת מחדל:\n\nimages/\n  profile_pics/\n  posts/\nvideos/\ndocuments/' },
            { type: 'code', title: 'העלאת תמונה', code: "// העלאה\nvar file = File('path/to/image.jpg');\nawait FirebaseStorage.instance\n  .ref('images/profile.jpg')\n  .putFile(file);", explanation: 'מעלה תמונה לענן' },
            { type: 'code', title: 'הורדת תמונה', code: "// קבלת URL\nString url = await FirebaseStorage.instance\n  .ref('images/profile.jpg')\n  .getDownloadURL();\n\n// להציג תמונה\nImage.network(url)", explanation: 'מוריד תמונה מהענן' },
            { type: 'note', content: 'שים לב לגודל הקבצים! תמונות גדולות = עלות גבוהה. תמיד דחוס לפני העלאה!' },
            { type: 'quiz', question: 'למה Storage ולא Firestore לתמונות?', options: ['Storage יותר זול', 'תמונות גדולות מדי', 'Storage יותר מהיר', 'חובה'], correct: 1 }
        ],
        homework: ['העלה תמונה ל-Storage', 'הורד אותה חזרה', 'למד על Storage Rules']
    },
    16: {
        sections: [
            { type: 'intro', title: 'חיבור Flutter ל-Firebase', items: ['יצירת פרויקט Firebase', 'הוספת אפליקציה', 'קבצי הגדרות', 'Packages נדרשים'] },
            { type: 'theory', title: 'שלבי החיבור', content: '1. צור פרויקט Firebase\n2. הוסף אפליקציה (Android/iOS)\n3. הורד קבצי הגדרות\n4. הוסף Packages\n5. אתחל Firebase' },
            { type: 'code', title: 'pubspec.yaml', code: "dependencies:\n  firebase_core: ^2.24.0\n  cloud_firestore: ^4.13.0\n  firebase_auth: ^4.15.0\n  firebase_storage: ^11.5.0", explanation: 'הוספת חבילות Firebase' },
            { type: 'code', title: 'אתחול Firebase', code: "void main() async {\n  WidgetsFlutterBinding.ensureInitialized();\n  await Firebase.initializeApp();\n  runApp(MyApp());\n}", explanation: 'מאתחל Firebase לפני הרצת האפליקציה' },
            { type: 'note', content: 'קבצי ההגדרות שונים לאנדרואיד ול-iOS! שים לב להוריד את הנכון.' },
            { type: 'quiz', question: 'מה עושה Firebase.initializeApp()?', options: ['מחק נתונים', 'מאתחל חיבור', 'יוצר משתמש', 'מעלה תמונה'], correct: 1 }
        ],
        homework: ['חבר את הפרויקט שלך ל-Firebase', 'ודא שהחיבור עובד', 'הרץ flutter run']
    },
    17: {
        sections: [
            { type: 'intro', title: 'קריאה וכתיבה ל-Firestore', items: ['CRUD', 'Futures & async', 'StreamBuilder', 'Real-time'] },
            { type: 'theory', title: 'פעולות CRUD', content: 'Create - יצירה\nRead - קריאה\nUpdate - עדכון\nDelete - מחיקה\n\nאלו 4 הפעולות הבסיסיות בכל מסד נתונים!' },
            { type: 'code', title: 'Create - יצירה', code: "await FirebaseFirestore.instance\n  .collection('tasks')\n  .add({\n    'title': 'למוד Flutter',\n    'done': false,\n    'created': DateTime.now()\n  });", explanation: 'יוצר משימה חדשה' },
            { type: 'code', title: 'Read - קריאה', code: "var snapshot = await FirebaseFirestore.instance\n  .collection('tasks')\n  .get();\n\nfor (var doc in snapshot.docs) {\n  print(doc.data());\n}", explanation: 'קורא את כל המשימות' },
            { type: 'code', title: 'Update - עדכון', code: "await FirebaseFirestore.instance\n  .collection('tasks')\n  .doc('task_id')\n  .update({'done': true});", explanation: 'מסמן משימה כהושלמה' },
            { type: 'code', title: 'Delete - מחיקה', code: "await FirebaseFirestore.instance\n  .collection('tasks')\n  .doc('task_id')\n  .delete();", explanation: 'מוחק משימה' },
            { type: 'note', content: 'StreamBuilder מאפשר עדכונים בזמן אמת! כל שינוי במסד → האפליקציה מתעדכנת מיד.' },
            { type: 'quiz', question: 'מה זה CRUD?', options: ['שם של ספרייה', '4 הפעולות הבסיסיות', 'מסד נתונים', 'Widget'], correct: 1 }
        ],
        homework: ['צור אפליקציית TODO', 'הוסף/מחק משימות', 'השתמש ב-StreamBuilder']
    },
    18: {
        sections: [
            { type: 'intro', title: 'ניהול משתמשים והרשאות', items: ['FirebaseAuth.currentUser', 'authStateChanges', 'Security Rules', 'Permissions'] },
            { type: 'theory', title: 'מי מחובר?', content: 'FirebaseAuth.instance.currentUser\n\nאם null → אף אחד לא מחובר\nאם יש ערך → זה המשתמש המחובר' },
            { type: 'code', title: 'בדיקת משתמש', code: "User? user = FirebaseAuth.instance.currentUser;\n\nif (user != null) {\n  print('מחובר: ${user.email}');\n  print('UID: ${user.uid}');\n} else {\n  print('לא מחובר');\n}", explanation: 'בודק מי מחובר' },
            { type: 'code', title: 'האזנה לשינויים', code: "FirebaseAuth.instance.authStateChanges()\n  .listen((User? user) {\n    if (user == null) {\n      print('משתמש יצא');\n    } else {\n      print('משתמש נכנס');\n    }\n  });", explanation: 'מתעדכן כשמשתמש נכנס/יוצא' },
            { type: 'theory', title: 'Security Rules', content: 'כללים שקובעים:\n• מי יכול לקרוא\n• מי יכול לכתוב\n• מה מותר ומה אסור\n\nדוגמה:\nכל משתמש רואה רק את המשימות שלו!' },
            { type: 'code', title: 'Security Rules דוגמה', code: "rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {\n    match /tasks/{taskId} {\n      allow read, write: if request.auth.uid == resource.data.userId;\n    }\n  }\n}", explanation: 'משתמש רואה רק את המשימות שלו' },
            { type: 'quiz', question: 'מה עושה authStateChanges()?', options: ['מחק משתמש', 'מקשיב לשינויים בהתחברות', 'יוצר משתמש', 'שומר נתונים'], correct: 1 }
        ],
        homework: ['הגדר Security Rules', 'בנה מסך כניסה/רישום', 'ודא שכל משתמש רואה רק את שלו']
    },
    19: {
        sections: [
            { type: 'intro', title: 'תכנון אפליקציה', items: ['User Stories', 'Wireframes', 'Data Modeling', 'MVP'] },
            { type: 'theory', title: 'למה לתכנן?', content: 'תכנון חוסך זמן!\n\nבלי תכנון:\n• כותבים קוד רע\n• צריך לשכתב\n• בזבוז זמן\n\nעם תכנון:\n• יודעים בדיוק מה לעשות\n• קוד מאורגן\n• חיסכון בזמן' },
            { type: 'theory', title: 'User Stories', content: 'תיאור של מה המשתמש רוצה לעשות.\n\nדוגמאות:\n"כמשתמש, אני רוצה להוסיף משימה חדשה"\n"כמשתמש, אני רוצה לסמן משימה כהושלמה"\n"כמשתמש, אני רוצה למחוק משימה"' },
            { type: 'theory', title: 'Wireframes', content: 'סקיצות של המסכים.\n\nלא צריך להיות מעצב!\nסתם ציור על נייר או בתוכנה פשוטה.\n\nמטרה: לראות איך זה ייראה.' },
            { type: 'theory', title: 'Data Modeling', content: 'איך נארגן את הנתונים ב-Firestore?\n\nדוגמה לאפליקציית TODO:\n\ntasks/\n  task1/\n    title: string\n    done: boolean\n    userId: string\n    created: timestamp' },
            { type: 'note', content: 'MVP = Minimum Viable Product. הגרסה המינימלית שעדיין שימושית. התחל פשוט!' },
            { type: 'quiz', question: 'מה זה MVP?', options: ['משחק', 'הגרסה המינימלית שעובדת', 'Widget', 'Firebase'], correct: 1 }
        ],
        homework: ['כתוב User Stories לאפליקציה שלך', 'צייר Wireframes', 'תכנן את מבנה הנתונים']
    },
    20: {
        sections: [
            { type: 'intro', title: 'State Management', items: ['בעיית State', 'Provider', 'ChangeNotifier', 'Consumer'] },
            { type: 'theory', title: 'מהי הבעיה?', content: 'נניח יש לנו מונה.\nהמונה במסך A.\nרוצים להציג אותו גם במסך B.\n\nאיך משתפים את המידע??' },
            { type: 'theory', title: 'הפתרון: Provider', content: 'Provider הוא מנגנון לשיתוף State.\n\nמגדירים State גלובלי → כל Widget יכול לגשת!' },
            { type: 'code', title: 'יצירת Provider', code: "class CounterModel extends ChangeNotifier {\n  int _count = 0;\n  \n  int get count => _count;\n  \n  void increment() {\n    _count++;\n    notifyListeners(); // מעדכן את כולם!\n  }\n}", explanation: 'מודל שכל Widget יכול להשתמש בו' },
            { type: 'code', title: 'שימוש ב-Provider', code: "ChangeNotifierProvider(\n  create: (context) => CounterModel(),\n  child: MyApp(),\n)", explanation: 'עוטף את האפליקציה' },
            { type: 'code', title: 'קריאה מ-Provider', code: "Consumer<CounterModel>(\n  builder: (context, counter, child) {\n    return Text('${counter.count}');\n  },\n)", explanation: 'Widget שמתעדכן אוטומטית' },
            { type: 'note', content: 'Provider הוא הפופולרי ביותר אבל יש גם: Riverpod, GetX, Bloc. כל אחד טוב למשהו אחר!' },
            { type: 'quiz', question: 'מה notifyListeners() עושה?', options: ['מוחק נתונים', 'מעדכן את כל ה-Widgets', 'יוצר Widget', 'שומר קובץ'], correct: 1 }
        ],
        homework: ['צור Provider פשוט', 'השתמש בו במספר Widgets', 'הבן את notifyListeners']
    },
    21: {
        sections: [
            { type: 'intro', title: 'ארכיטקטורת אפליקציה', items: ['Separation of Concerns', 'מבנה תיקיות', 'Design Patterns', 'Clean Code'] },
            { type: 'theory', title: 'למה ארגון חשוב?', content: 'אפליקציה קטנה = קל לנהל\nאפליקציה גדולה = בלגן אם לא מאורגן!\n\nארגון טוב:\n• קל למצוא קוד\n• קל להוסיף תכונות\n• קל לתקן באגים' },
            { type: 'theory', title: 'מבנה תיקיות מומלץ', content: 'lib/\n  main.dart\n  screens/ - מסכים\n  widgets/ - Widgets משותפים\n  services/ - Firebase וכו\'\n  models/ - מודלים של נתונים\n  providers/ - State Management\n  utils/ - פונקציות עזר' },
            { type: 'note', content: 'Separation of Concerns = הפרדת אחריות. כל קובץ עושה דבר אחד בלבד!' },
            { type: 'example', title: 'דוגמה רעה vs טובה', items: ['❌ רע: הכל בקובץ אחד של 1000 שורות', '✅ טוב: כל מסך בקובץ נפרד', '✅ טוב: כל Widget בקובץ משלו', '✅ טוב: כל Service בקובץ נפרד'] },
            { type: 'quiz', question: 'איפה שמים Widgets משותפים?', options: ['main.dart', 'screens/', 'widgets/', 'models/'], correct: 2 }
        ],
        homework: ['ארגן את הפרויקט שלך', 'צור מבנה תיקיות נכון', 'העבר קוד למקומות המתאימים']
    },
    22: {
        sections: [
            { type: 'intro', title: 'אינטגרציה מלאה', items: ['חיבור כל החלקים', 'UI + Firebase', 'State + Data', 'Error Handling'] },
            { type: 'theory', title: 'כל מה שלמדנו ביחד!', content: 'עד עכשיו למדנו:\n• Flutter UI\n• Firebase\n• State Management\n• ארכיטקטורה\n\nעכשיו - נחבר הכל לאפליקציה אמיתית!' },
            { type: 'example', title: 'אפליקציית TODO מלאה', items: ['מסך התחברות עם Firebase Auth', 'רשימת משימות עם Firestore', 'הוספה/מחיקה בזמן אמת', 'State Management עם Provider', 'ארכיטקטורה נכונה'] },
            { type: 'theory', title: 'Error Handling - טיפול בשגיאות', content: 'מה אם:\n• אין אינטרנט?\n• שגיאה בשרת?\n• המשתמש הקליד שם משתמש לא נכון?\n\nצריך להציג הודעות ברורות!' },
            { type: 'code', title: 'טיפול בשגיאות', code: "try {\n  await Firebase.signIn(...);\n} catch (e) {\n  if (e is FirebaseAuthException) {\n    if (e.code == 'user-not-found') {\n      showError('משתמש לא נמצא');\n    } else if (e.code == 'wrong-password') {\n      showError('סיסמה שגויה');\n    }\n  }\n}", explanation: 'תפיסת שגיאות והצגת הודעות' },
            { type: 'note', content: 'תמיד הצג Loading Indicator כשמחכים לשרת! המשתמש צריך לדעת שמשהו קורה.' },
            { type: 'quiz', question: 'מה עושים כשיש שגיאה?', options: ['להתעלם', 'להציג הודעה למשתמש', 'לסגור את האפליקציה', 'למחוק נתונים'], correct: 1 }
        ],
        homework: ['בנה אפליקציה מלאה', 'חבר UI ל-Firebase', 'טפל בשגיאות']
    },
    23: {
        sections: [
            { type: 'intro', title: 'בדיקות ואבטחת איכות', items: ['Unit Tests', 'Widget Tests', 'Debugging', 'Best Practices'] },
            { type: 'theory', title: 'למה לבדוק?', content: 'קוד בלי בדיקות = קוד עם באגים!\n\nבדיקות מוודאות:\n• הקוד עובד\n• אין רגרסיות\n• הכל תקין' },
            { type: 'theory', title: 'סוגי בדיקות', content: 'Unit Tests - בודק פונקציה בודדת\nWidget Tests - בודק Widget\nIntegration Tests - בודק זרימה שלמה' },
            { type: 'code', title: 'Unit Test דוגמה', code: "test('Counter increments', () {\n  final counter = Counter();\n  counter.increment();\n  expect(counter.value, 1);\n});", explanation: 'בודק שהמונה עובד' },
            { type: 'theory', title: 'Debugging - איתור באגים', content: 'כלים:\n• Print statements - הדפסות\n• Debugger - עצירת קוד בנקודות\n• Flutter DevTools - כלים מתקדמים' },
            { type: 'note', content: 'Best Practices: שמות ברורים, פונקציות קצרות, הערות, קוד נקי!' },
            { type: 'quiz', question: 'מה זה Unit Test?', options: ['בדיקת פונקציה בודדת', 'בדיקת כל האפליקציה', 'בדיקת עיצוב', 'בדיקת מהירות'], correct: 0 }
        ],
        homework: ['כתוב Unit Test ראשון', 'נסה את ה-Debugger', 'בדוק את הקוד שלך']
    },
    24: {
        sections: [
            { type: 'intro', title: 'אופטימיזציה וביצועים', items: ['למה ביצועים חשובים', 'בעיות נפוצות', 'פתרונות', 'כלי מדידה'] },
            { type: 'theory', title: 'למה ביצועים חשובים?', content: 'משתמשים נוטשים אפליקציות איטיות!\n\nאפליקציה מהירה:\n• יותר נעימה\n• פחות תסכול\n• יותר שימוש' },
            { type: 'theory', title: 'בעיות נפוצות', content: 'Rebuilds מיותרים - Widgets מתעדכנים בלי סיבה\nתמונות כבדות - תמונות ענקיות\nQueries לא יעילות - שליפת יותר מדי נתונים' },
            { type: 'theory', title: 'פתרונות', content: 'const Widgets - Widgets שלא משתנים\nImage Caching - שמירת תמונות בזיכרון\nPagination - טעינת מידע בחלקים\nLazy Loading - טעינה רק כשצריך' },
            { type: 'code', title: 'const Widget', code: "// ✅ טוב - const\nconst Text('שלום');\n\n// ❌ רע - בלי const\nText('שלום');", explanation: 'const מונע rebuilds מיותרים' },
            { type: 'note', content: 'כלים למדידה: Flutter DevTools Performance, Timeline, Performance Overlay' },
            { type: 'quiz', question: 'למה const חשוב?', options: ['מונע rebuilds', 'יותר יפה', 'חובה', 'מהיר יותר לכתוב'], correct: 0 }
        ],
        homework: ['מצא rebuilds מיותרים', 'הוסף const', 'דחוס תמונות']
    },
    25: {
        sections: [
            { type: 'intro', title: 'הכנה לפרסום', items: ['דרישות Store', 'App Signing', 'Build', 'העלאה'] },
            { type: 'theory', title: 'דרישות Google Play ו-App Store', content: 'אייקון - 512x512 פיקסל\nצילומי מסך - 3-8 תמונות\nתיאור - מה האפליקציה עושה\nמדיניות פרטיות - חובה!\nקטגוריה - למשל: פרודוקטיביות' },
            { type: 'theory', title: 'App Signing - חתימה דיגיטלית', content: 'כל אפליקציה צריכה חתימה.\n\nזה מאמת:\n• מי פיתח\n• שהאפליקציה לא שונתה\n• אבטחה' },
            { type: 'code', title: 'Build לאנדרואיד', code: "flutter build apk --release\n\n// או\nflutter build appbundle --release", explanation: 'יוצר קובץ להעלאה' },
            { type: 'code', title: 'Build ל-iOS', code: "flutter build ios --release", explanation: 'יוצר build ל-iOS' },
            { type: 'theory', title: 'תהליך העלאה', content: 'Google Play:\n1. צור חשבון Developer\n2. צור אפליקציה חדשה\n3. העלה APK/AAB\n4. מלא פרטים\n5. שלח לבדיקה\n\nApp Store:\n1. צור חשבון Apple Developer\n2. צור App ב-App Store Connect\n3. העלה דרך Xcode\n4. מלא פרטים\n5. שלח לבדיקה' },
            { type: 'note', content: 'הבדיקה לוקחת ימים! Google מהיר יותר (שעות-יום), Apple יותר איטי (ימים-שבוע).' },
            { type: 'example', title: 'מזל טוב! 🎉', items: ['סיימת את הקורס!', 'יש לך את כל הידע לבנות אפליקציות', 'עכשיו - תתרגל!', 'בנה, פרסם, למד מטעויות', 'המסע רק מתחיל!'] },
            { type: 'quiz', question: 'איך מגיעים ל-Google Play?', options: ['שולחים מייל', 'מעלים APK דרך Console', 'מתקשרים', 'זה קורה אוטומטית'], correct: 1 }
        ],
        homework: ['הכן את האפליקציה לפרסום', 'צור אייקון ותיאור', 'פרסם את האפליקציה הראשונה שלך! 🚀']
    }
};
