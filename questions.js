const PRETEST_DECKS = [
  {
    "id": 1,
    "source": "[1] 50 CÂU PRETEST.docx",
    "questions": [
      {
        "number": 1,
        "topic": "Mạng & Web",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Địa chỉ IP xác định máy hoặc giao diện mạng. Số cổng TCP/UDP giúp hệ điều hành chuyển dữ liệu tới đúng dịch vụ trên máy đó. Ví dụ, cùng một IP có thể chạy HTTP ở cổng 80 và HTTPS ở cổng 443.",
        "prompt": "In the same computer with many applications running at the same time, which of the following parameters is often used to distinguish applications from each other?",
        "options": [
          "IP address",
          "Domain name",
          "Port",
          "None of above"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "1."
      },
      {
        "number": 2,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Bcc là bản sao ẩn. Người ở trường Bcc vẫn nhận thư, còn người nhận khác không thấy địa chỉ Bcc trong các trường người nhận.",
        "reference": {
          "label": "Chuẩn thư điện tử về Cc và Bcc",
          "url": "https://www.rfc-editor.org/rfc/rfc5322#section-3.6.3"
        },
        "prompt": "Enter your email address in the Bcc - Blind Carbon Copy field?",
        "options": [
          "Send a copy of the email to the recipient, preventing other recipients from seeing this email address",
          "Copy the email into a confidential copy for archiving",
          "Send a copy of the email to the recipient, allowing all other recipients to see this email address"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "2."
      },
      {
        "number": 3,
        "topic": "Mạng & Web",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "jQuery là thư viện JavaScript có thể tải qua thẻ <script> từ CDN như Google Hosted Libraries hoặc từ file tự lưu. Trình duyệt không tích hợp sẵn jQuery.",
        "prompt": "Which statement is true?",
        "options": [
          "To use jQuery, you do not have to do anything. Most browser (Internet Explorer, Chrome, Firefox and Opera) have the jQuery library built in the browser.",
          "To use jQuery, you can refer to a hosted jQuery at any website",
          "To use jQuery, you can include jQuery from a CDN, like Google",
          "To use jQuery, you must buy the jQuery library at www.jquery.com"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "3."
      },
      {
        "number": 4,
        "topic": "Java & OOP",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Toán tử && yêu cầu cả hai điều kiện cùng đúng. Không có số nguyên x nào vừa nhỏ hơn 10 vừa lớn hơn 50, nên sau khi nhập số hợp lệ chương trình luôn chạy nhánh else và gán y = 50.",
        "prompt": "",
        "options": [
          "Will always assign 100 to y",
          "Will always assign 50 to y",
          "Will assign either 100 or 50 to y, based on the value of x",
          "No conclusions can be drawn"
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "images": [
          "1-image1.png"
        ],
        "sourceAnswer": "B. Will always assign 50 to y"
      },
      {
        "number": 5,
        "topic": "Mạng & Web",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "var stdName; là một khai báo hợp lệ trong JavaScript. JavaScript hiện đại còn có let cho biến gán lại được và const cho tên biến không được gán lại.",
        "prompt": "How do you declare a JavaScript variable?",
        "options": [
          "v stdName;",
          "variable stdName;",
          "string stdName;",
          "var stdName;"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "4."
      },
      {
        "number": 6,
        "topic": "Lập trình di động",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Dart là ngôn ngữ dùng để viết ứng dụng Flutter. Flutter cung cấp bộ công cụ và các widget để xây dựng giao diện bằng Dart.",
        "reference": {
          "label": "Tài liệu kiến trúc Flutter",
          "url": "https://docs.flutter.dev/resources/architectural-overview"
        },
        "prompt": "What language does Flutter framework use?",
        "options": [
          "Flutter",
          "Java",
          "Groove",
          "Dart"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "5."
      },
      {
        "number": 7,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Mô hình lớp của công nghệ phần mềm gồm nền tảng chất lượng (quality focus), quy trình (process), phương pháp (methods) và công cụ (tools). Manufacturing nằm ngoài bốn lớp này.",
        "prompt": "Which of the items listed below is not one of the software engineering layers?",
        "options": [
          "Methods",
          "Process",
          "Manufacturing",
          "Tools"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "6."
      },
      {
        "number": 8,
        "topic": "Quản lý dự án",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "SPI = EV/PV = 1,10. Giá trị công việc đã làm cao hơn kế hoạch nên dự án đi trước tiến độ. CPI = EV/AC = 0,95. Chi phí thực tế lớn hơn giá trị đạt được nên dự án vượt ngân sách cho phần việc đã làm.",
        "reference": {
          "label": "Cách đọc SPI và CPI của PMI",
          "url": "https://www.pmi.org/learning/library/project-management-middle-five-stages-6969"
        },
        "prompt": "If a project is halfway completed, its schedule performance index is 110 percent, and its cost performance index is 95 percent, how is it progressing?",
        "options": [
          "It is ahead of schedule and under budget.",
          "It is behind schedule and under budget.",
          "It is behind schedule and over budget",
          "It is ahead of schedule and over budget."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "7."
      },
      {
        "number": 9,
        "topic": "Mạng & Web",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Thuộc tính style đặt CSS trực tiếp lên một phần tử. Ví dụ, <p style=\"color: red\"> áp dụng màu đỏ cho đoạn văn đó. class và id thường dùng để liên kết phần tử với bộ chọn CSS.",
        "prompt": "Which HTML attribute is used to define inline styles?",
        "options": [
          "styles",
          "style",
          "id",
          "class"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "8."
      },
      {
        "number": 10,
        "topic": "Lập trình di động",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Phát triển đa nền tảng hướng tới chạy ứng dụng trên nhiều hệ điều hành, ví dụ Android và iOS, với một phần mã dùng chung. Hybrid và các hướng dùng UI native hoặc tự vẽ là các cách triển khai khác nhau.",
        "prompt": "What does Cross-platform mobile development mean?",
        "options": [
          "Progressive web apps",
          "Rapid mobile app development",
          "Hybrid mobile app development",
          "The creation of software applications that are compatible with multiple mobile operating systems"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "9."
      },
      {
        "number": 11,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Gặp trực tiếp giúp nghe từng bên, nhờ người phù hợp hỗ trợ có thể hữu ích khi cần hòa giải, và nhận lỗi khi mình có trách nhiệm giúp nhóm tập trung vào cách xử lý. Vì cả ba hành động đều có thể giúp, lựa chọn tổng hợp phù hợp nhất.",
        "prompt": "If you are the leader of the group, which of the following can resolve conflicts in the group?",
        "options": [
          "Meet the members directly to ask for the reason",
          "All is correct",
          "Ask a more reputable person to find out the cause and find a solution",
          "Be willing to admit fault, if you are the one at fault."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "10."
      },
      {
        "number": 12,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Amazon Relational Database Service (Amazon RDS) là dịch vụ cơ sở dữ liệu quan hệ được quản lý của AWS. Dịch vụ hỗ trợ các việc vận hành như sao lưu và bảo trì cho các hệ quản trị được hỗ trợ.",
        "prompt": "RDS is a service provided by...",
        "options": [
          "Google",
          "IBM",
          "AWS",
          "Microsoft"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "11."
      },
      {
        "number": 13,
        "topic": "Quản lý dự án",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Work Breakdown Structure (WBS) phân rã toàn bộ phạm vi công việc theo các sản phẩm bàn giao thành phần nhỏ hơn. Work package là một phần ở cấp thấp trong WBS, còn WBS dictionary mô tả chi tiết các phần đó.",
        "prompt": "A ______ is a deliverable-oriented grouping of the work involved in a project that defines its total scope.",
        "options": [
          "WBS dictionary",
          "WBS",
          "work package",
          "scope statement"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "12."
      },
      {
        "number": 14,
        "topic": "Java & OOP",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Trừu tượng hóa giữ lại những đặc điểm cần thiết và giấu chi tiết triển khai. Ví dụ, người gọi dùng phương thức pay() mà chỉ cần biết đầu vào và kết quả, không cần biết các bước xử lý bên trong.",
        "prompt": "In object-oriented programming, what does abstraction focus on?",
        "options": [
          "Provides only the necessary characteristics of an object, hiding its complex details.",
          "How subclasses inherit properties and methods from another class.",
          "How to create an abstract class.",
          "How to implement methods of a class."
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "sourceNumber": "13."
      },
      {
        "number": 15,
        "topic": "Mạng & Web",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Servlet xử lý HTTP trong Java thường kế thừa HttpServlet và triển khai doGet() hoặc doPost(). HttpServletRequest là interface biểu diễn yêu cầu, còn Servlet là interface của đặc tả Servlet.",
        "prompt": "A servlet is a Java class that extends the:",
        "options": [
          "Servlet class",
          "HttpGenericServlet class",
          "HttpServletRequest class",
          "HttpServlet class"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "14.",
        "note": "Trong các lựa chọn, HttpServlet là lớp cơ sở thường dùng cho servlet HTTP. Jakarta Servlet cũng có GenericServlet dùng độc lập giao thức."
      },
      {
        "number": 16,
        "topic": "Mạng & Web",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Phần tử <script> chứa mã JavaScript hoặc tham chiếu đến file JavaScript qua thuộc tính src. Các tên <javascript>, <scripting> và <js> không phải phần tử HTML để thực thi mã.",
        "prompt": "Inside which HTML element do we put the JavaScript?",
        "options": [
          "<javascript>",
          "<scripting>",
          "<script>",
          "<js>"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "15."
      },
      {
        "number": 17,
        "topic": "Java & OOP",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Override là ghi đè hành vi của phương thức đối tượng kế thừa, với chữ ký phù hợp ở lớp con. Overload là khai báo nhiều phương thức trùng tên nhưng có danh sách tham số khác nhau.",
        "prompt": "When you implement a method that is defined in a superclass, you __________ the original method.",
        "options": [
          "overload",
          "call",
          "override",
          "copy"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "16."
      },
      {
        "number": 18,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Amazon DynamoDB do AWS cung cấp. Đây là dịch vụ cơ sở dữ liệu NoSQL được quản lý, hỗ trợ mô hình khóa–giá trị và tài liệu.",
        "prompt": "DynamoDB is a service provided by...",
        "options": [
          "Microsoft",
          "AWS",
          "Oracle",
          "IBM"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "17."
      },
      {
        "number": 19,
        "topic": "Java & OOP",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "_id là tên hợp lệ trong các lựa chọn. Dấu gạch dưới có thể đứng đầu tên, còn #, dấu chấm và dấu trừ làm các lựa chọn còn lại không còn là một định danh thông thường.",
        "prompt": "Which of the following are valid identifiers?",
        "options": [
          "#id",
          "id.",
          "-id",
          "_id"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "18."
      },
      {
        "number": 20,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Ứng dụng email thường thêm FW: hoặc FWD: vào tiêu đề thư chuyển tiếp. CC là trường người nhận bản sao, còn RE: thường xuất hiện khi trả lời thư.",
        "prompt": "What is the prefix when forwarding emails?",
        "options": [
          "CC - Abbreviation for the word Carbon Copy",
          "FW or FWD - Abbreviation for the word Forward",
          "The title has not changed"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "19."
      },
      {
        "number": 21,
        "topic": "Java & OOP",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Quan hệ “is a” biểu diễn quan hệ kiểu con, ví dụ Dog là một Animal. Với lớp Java, quan hệ này thường được mô hình bằng kế thừa. Composition và aggregation mô tả quan hệ “has a”, ví dụ xe có động cơ.",
        "prompt": "A 'is a' relationship is the best description for:",
        "options": [
          "Composition",
          "Encapsulation",
          "Inheritance",
          "Aggregation"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceNumber": "20."
      },
      {
        "number": 22,
        "topic": "Java & OOP",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Đóng gói gom dữ liệu và hành vi vào cùng một đối tượng. Chẳng hạn, số dư có thể là trường private và chỉ thay đổi qua deposit() hoặc withdraw() để đối tượng kiểm soát dữ liệu hợp lệ.",
        "prompt": "Data encapsulation mean?",
        "options": [
          "Store data in a file so it can be read later",
          "Store an object's data in the object's variables, and provide methods to access those object variables",
          "Place all data in the program's code",
          "Put some of the object's information into a repository so it can be accessed later"
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "sourceNumber": "21."
      },
      {
        "number": 23,
        "topic": "Java & OOP",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Package là không gian tên dùng để nhóm các lớp và interface liên quan. Ví dụ, java.util nhóm nhiều kiểu tiện ích như ArrayList và HashMap.",
        "prompt": "To organize elements into groups we use",
        "options": [
          "Component",
          "Class và interface",
          "Package",
          "Class"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceNumber": "22."
      },
      {
        "number": 24,
        "topic": "Java & OOP",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Kiểu khai báo của c là MyShape, nên c.ratio đọc trường ratio của MyShape và cho 8. Phương thức accelerate() bị ghi đè, nên Java chọn phiên bản của đối tượng thực tế Main và in “8 Item : Main”.",
        "prompt": "",
        "options": [
          "None of the above",
          "9 Item : Main",
          "8 Item : Main",
          "8 Item : Shape",
          "9 Item : Shape"
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D.",
          "E."
        ],
        "images": [
          "1-image2.png"
        ],
        "sourceAnswer": "B. 8 item:Main"
      },
      {
        "number": 25,
        "topic": "Lập trình di động",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Mobile First ưu tiên thiết kế cho màn hình nhỏ và nhu cầu chính của người dùng di động. Sau đó có thể mở rộng bố cục cho màn hình lớn, chẳng hạn bằng media query với min-width.",
        "prompt": "What does Mobile First mean?",
        "options": [
          "Hybrid mobile app development",
          "Programming Language",
          "Make web apps after mobile apps",
          "Mobile first shifts the paradigm of a Web-site user experience"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "23.",
        "note": "Lựa chọn được chấm là cách diễn đạt gần nhất với Mobile First trong file."
      },
      {
        "number": 26,
        "topic": "Quản lý dự án",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Ba ràng buộc kinh điển là phạm vi (scope), thời gian (time) và chi phí (cost). Truyền thông vẫn là hoạt động quản lý dự án, nhưng nằm ngoài bộ ba này.",
        "prompt": "Which of the following is not part of the triple constraint of project management?",
        "options": [
          "Meeting scope goals",
          "Meeting time goals",
          "Meeting communications goals",
          "Meeting cost goals"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "24."
      },
      {
        "number": 27,
        "topic": "Java & OOP",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Khai báo Class1 cls1 = null chưa dùng Class1 theo cách kích hoạt khởi tạo lớp. new Class2() khởi tạo BaseClass trước rồi đến Class2, nên hai khối static in lần lượt “super ” và “two ”.",
        "reference": {
          "label": "Đặc tả Java về khởi tạo lớp",
          "url": "https://docs.oracle.com/javase/specs/jls/se24/html/jls-12.html#jls-12.4.1"
        },
        "prompt": "",
        "options": [
          "It will print super and two",
          "It will print one, two and super",
          "It will print one, super and two",
          "It will print two and super",
          "None of the above"
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D.",
          "E."
        ],
        "images": [
          "1-image3.png"
        ],
        "sourceAnswer": "A. It will print super and two"
      },
      {
        "number": 28,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Hãy nghe hết góp ý và hỏi ví dụ cụ thể để xác định điểm có thể cải thiện. Bạn có thể xem xét phần góp ý hợp lý trước khi quyết định cách phản hồi hoặc điều chỉnh.",
        "prompt": "When everyone criticizes you, what is your reaction?",
        "options": [
          "all are correct",
          "Feeling very angry, because you hate being looked down on the most",
          "Unmoved, you know what's right, no one can change your mind",
          "The expression on your face is very happy because thanks to them you know what your flaws are"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "25.",
        "note": "File tô A. Nếu mục tiêu là phản hồi mang tính xây dựng, D là lựa chọn phù hợp nhất trong các phương án."
      },
      {
        "number": 29,
        "topic": "Java & OOP",
        "answers": [
          [
            0,
            1
          ]
        ],
        "explanation": "Lớp vô danh được khai báo và tạo đối tượng trong cùng một biểu thức, phù hợp cho một triển khai ngắn dùng tại chỗ. Tên nhị phân có dạng tên lớp bao ngoài, dấu $ và một dãy chữ số, ví dụ Main$1.",
        "reference": {
          "label": "Java Language Specification về tên nhị phân",
          "url": "https://docs.oracle.com/javase/specs/jls/se25/html/jls-13.html#jls-13.1"
        },
        "prompt": "In Java, what is an anonymous class? When should we use anonymous class? (Choose all correct answers)",
        "options": [
          "An anonymous class is a class without a name, declared and instantiated at the same time, so it should be used when it is used only once.",
          "The anonymous class will be compiled with a name of the form \"EnclosingClass$n.class\", where \"n\" is a counter for anonymous classes in enclosing class",
          "An anonymous class is a class without a name, declared and instantiated at the same time, so it should be used when it is used many times.",
          "An anonymous class is a class without a name, declared inside another class, and used as a normal class."
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "sourceNumber": "26."
      },
      {
        "number": 30,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "S3 là viết tắt của Simple Storage Service. Đây là dịch vụ lưu trữ đối tượng của AWS, tổ chức dữ liệu dưới dạng object trong bucket.",
        "prompt": "S3 in AWS is...",
        "options": [
          "Shortly Storage Service",
          "Super Storage Service",
          "Simple Storage Service",
          "Serialization Storage Service"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "27."
      },
      {
        "number": 31,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            0,
            2,
            3
          ]
        ],
        "explanation": "Thông điệp rõ giúp người nhận hiểu đúng, lắng nghe giúp xác nhận họ đang nghĩ gì, và xử lý linh hoạt giúp điều chỉnh khi tình huống thay đổi. Bằng cấp và địa vị không trực tiếp bảo đảm ba việc đó.",
        "prompt": "In your opinion, which of the following factors will determine your success in the communication process?",
        "options": [
          "Dexterity in handling communication situations",
          "Degrees and qualifications",
          "The message conveyed clearly",
          "Effective listening skills",
          "Social status"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d.",
          "e."
        ],
        "sourceInstruction": "Please choose 3 answers. Select one or more:",
        "sourceNumber": "28."
      },
      {
        "number": 32,
        "topic": "Lập trình di động",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Java và Kotlin đều có thể dùng để phát triển ứng dụng Android native. Dart thường đi với Flutter cho đa nền tảng, còn Swift và Objective-C thường dùng ở hệ sinh thái Apple.",
        "prompt": "What Language is Used to Develop Android Apps?",
        "options": [
          "Object C or Swift",
          "JavaKotlin",
          "Java or Dart",
          "Groove-Python"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "29."
      },
      {
        "number": 33,
        "topic": "Java & OOP",
        "answers": [],
        "explanation": "Lời giải gốc đề cập việc kế thừa giữa hai package. Để lớp con truy cập lớp cha từ package khác, lớp cha cần có quyền truy cập phù hợp, và lớp con cần import kiểu đó hoặc dùng tên đầy đủ của kiểu.",
        "prompt": "",
        "options": [],
        "optionLabels": [],
        "sourceNumber": "30.",
        "sourceAnswer": "C. Error at compile time (mất câu hỏi)\nExplanation: The code will fail to compile because class A and class B are in different\npackages, and class B attempts to extend class A. For this to work, class A must be declared\nas public. If it is not declared as public, it is only accessible within its own package (p).",
        "ungradedReason": "File ghi “mất câu hỏi” và chỉ còn đáp án kèm lời giải."
      },
      {
        "number": 34,
        "topic": "Mạng & Web",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Đặt <link rel=\"stylesheet\" href=\"styles.css\"> trong <head> là cách thông thường để trình duyệt phát hiện và tải CSS sớm khi phân tích tài liệu.",
        "prompt": "Where in an HTML document is the correct place to refer to an external style sheet?",
        "options": [
          "At the end of the document",
          "In the <body> section",
          "Any where",
          "In the <head> section"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "31."
      },
      {
        "number": 35,
        "topic": "Java & OOP",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Một lớp Java chỉ có tối đa một lớp cha trực tiếp trong mệnh đề extends. Lớp đó vẫn có thể triển khai nhiều interface với implements.",
        "prompt": "In Java, a class can inherit from how many other classes?",
        "options": [
          "A class can inherit from many other classes",
          "A class can inherit only from one another class",
          "A class can inherit from many other classes but it has to be in the same package",
          "A class cannot inherit from another class"
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "sourceNumber": "32."
      },
      {
        "number": 36,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Độ phức tạp chu trình đo số đường thực thi độc lập tuyến tính qua đồ thị luồng điều khiển. Ví dụ, hàm có một câu if đơn giản có hai đường cơ sở, ứng với điều kiện đúng và sai.",
        "prompt": "The cyclomatic complexity metric provides the designer with information regarding the number of  Select one:",
        "options": [
          "errors in the program",
          "independent logic paths in the program",
          "statements in the program",
          "cycles in the program"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceNumber": "33."
      },
      {
        "number": 37,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Deployment, Component và State Machine (hay State-chart) là các loại biểu đồ UML. Relationship là tên chung của các liên kết như association và dependency, không phải tên một loại biểu đồ UML chuẩn.",
        "prompt": "Which of the following is not a UML diagram?",
        "options": [
          "Deployment diagram",
          "Component diagram",
          "State-chart diagram",
          "Relationship diagram"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceNumber": "34."
      },
      {
        "number": 38,
        "topic": "Java & OOP",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Nếu lớp con còn phương thức trừu tượng được kế thừa mà chưa có triển khai phù hợp, lớp con phải được khai báo abstract. Lớp cụ thể chỉ tạo được đối tượng khi mọi phương thức trừu tượng đã được triển khai.",
        "prompt": "In Java, a subclass of an abstract class may not implement the abstract methods of the parent class. So what is that subclass?",
        "options": [
          "That subclass is a concrete class (not an abstract class)",
          "That subclass is a final class",
          "That subclass is an interface",
          "That subclass is an abstract class."
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "sourceNumber": "35."
      },
      {
        "number": 39,
        "topic": "Quản lý dự án",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Define Activities phân rã các gói công việc thành hoạt động để lập tiến độ. Kết quả gồm danh sách hoạt động, thuộc tính hoạt động và danh sách mốc. Sequence Activities dùng các hoạt động đó để xác định quan hệ trước sau.",
        "prompt": "Which of the following processes in Time Management that outputs include an activity list, activity attributes, a milestone list, and project management plan updates.",
        "options": [
          "activity sequencing",
          "planning schedule management",
          "estimating activity resources",
          "defining activities"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "36."
      },
      {
        "number": 40,
        "topic": "Java & OOP",
        "answers": [],
        "explanation": "Theo các bước còn lại trong file, i lần lượt nhận 0, 3, 6 và 9. Tổng các giá trị này là 18. Khi i thành 12, điều kiện i < 10 sai và vòng lặp dừng.",
        "prompt": "",
        "options": [],
        "optionLabels": [],
        "sourceNumber": "37.",
        "sourceAnswer": "C. 18 ( mất câu hỏi)\nExplanation: The loop increments i by 3 each time and adds it to sum. The iterations are as\nfollows:\nIteration 1: i = 0, sum = 0\nIteration 2: i = 3, sum = 0 + 3 = 3\nIteration 3: i = 6, sum = 3 + 6 = 9\nIteration 4: i = 9, sum = 9 + 9 = 18\nThe loop stops when i reaches 12 (not less than 10). Hence, the value of sum is 18.",
        "ungradedReason": "File ghi “mất câu hỏi” và chỉ còn đáp án kèm lời giải."
      },
      {
        "number": 41,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            0,
            3
          ],
          [
            2,
            3
          ]
        ],
        "explanation": "Quan sát và lắng nghe giúp người trình bày biết người nghe có theo kịp hay không. Cách trình bày thân thiện hoặc trang trọng có thể phù hợp tùy bối cảnh. Có hai cặp được chấp nhận khi mỗi cặp có lựa chọn quan sát và lắng nghe.",
        "prompt": "Which of the following guidelines should you follow to ensure successful communication?",
        "options": [
          "Presented in a friendly manner.",
          "Just thank your listeners when they ask questions.",
          "Presented in a dignified manner.",
          "Observe and listen to see if people are paying attention to the information you present."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Please choose 2 answers. Select one or more:",
        "sourceNumber": "38.",
        "note": "Các bộ đề tô khác nhau ở lựa chọn về cách trình bày. Câu này chấp nhận cả hai cách nếu đi kèm quan sát và lắng nghe."
      },
      {
        "number": 42,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Theo cách phân loại trong giáo trình Pressman, QFD có normal (được nêu trực tiếp), expected (được ngầm kỳ vọng) và exciting (tạo bất ngờ tích cực). Mandatory không phải một tên nhóm riêng trong cách phân loại này.",
        "reference": {
          "label": "Giáo trình Pressman, mục Quality Function Deployment",
          "url": "https://mlsu.ac.in/econtents/16_EBOOK-7th_ed_software_engineering_a_practitioners_approach_by_roger_s._pressman_.pdf#page=160"
        },
        "prompt": "Which of the following is not one of the requirement classifications used in Quality Function Deployment (QFD)?",
        "options": [
          "normal",
          "exciting",
          "Expected",
          "mandatory"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "39."
      },
      {
        "number": 43,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Amazon S3 lưu dữ liệu theo đối tượng. Mỗi object nằm trong một bucket và được xác định trong bucket bằng một key. Ví dụ, ứng dụng có thể lưu ảnh người dùng vào S3 mà không cần gắn ổ đĩa riêng cho từng máy chủ.",
        "prompt": "What is Amazon S3?",
        "options": [
          "Is an object storage service that offers industry-leading scalability, data availability, security, and performance.",
          "Is storage hard drive that offers industry-leading scalability, data availability, security, and performance.",
          "Is an object storage service that does not allow to industry-leading scalability, data availability, security, and performance.",
          "Is a storage hard drive provided by AWS."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "40."
      },
      {
        "number": 44,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            1,
            2
          ]
        ],
        "explanation": "Để đạt đồng thuận, trưởng nhóm tạo cơ hội cho mọi người tham gia và cùng cân nhắc ý kiến, ưu và nhược điểm trước khi quyết định. Tự quyết một mình sẽ bỏ qua quá trình đó.",
        "prompt": "To achieve consensus on decisions in a group, the group leader needs?",
        "options": [
          "Decide for yourself in the direction you think is right",
          "Everyone should be involved in the decision-making process",
          "Each person gives an opinion or the pros and cons of a goal-based decision needing to reach a certain consensus."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c."
        ],
        "sourceInstruction": "Select one or more:",
        "sourceNumber": "41."
      },
      {
        "number": 45,
        "topic": "Mạng & Web",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Một server có thể xử lý kết nối của nhiều client. Mỗi kết nối một luồng là cách triển khai trong ví dụ của đề. Server cũng có thể dùng thread pool hoặc I/O bất đồng bộ để xử lý nhiều kết nối.",
        "prompt": "What conditions does the Client - Server model satisfy?",
        "options": [
          "A server only serves the request of a client.",
          "A client can serve multiple Servers. The connection to each server is handled by one thread",
          "A client only serves the request of a server.",
          "A server can serve multiple clients. The connection to each client is handled by one thread"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "42."
      },
      {
        "number": 46,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Chọn từ quen thuộc và phù hợp với người đọc giúp họ hiểu đúng nội dung và hành động cần làm. Tiếng lóng hoặc biệt ngữ có thể khiến người ngoài nhóm hiểu sai.",
        "prompt": "To create an effective message, which of the following guidelines would you follow?",
        "options": [
          "Use slang",
          "Use confusing language",
          "Use jargon and local words",
          "Choose suitable words that are easy to understand"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "43."
      },
      {
        "number": 47,
        "topic": "Java & OOP",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Điểm trung bình là 42,5 / 7, xấp xỉ 6,07. Bốn điểm đạt điều kiện >= trung bình là 8,0, 7,5, 9,0 và 8,0. count() trả long, và phép ép (int) hợp lệ với giá trị 4.",
        "prompt": "",
        "options": [
          "Number of students with math scores.",
          "Number of students returned is 4.",
          "The method is error, because of casting from long (8 bytes) to int (4 bytes)",
          "Number of students with math scores greater than or equal to the average math score of all students."
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "images": [
          "1-image4.png",
          "1-image5.png"
        ],
        "sourceAnswer": "B. Number of students returned is 4.",
        "note": "B cho giá trị số cụ thể. D mô tả tiêu chí đếm."
      },
      {
        "number": 48,
        "topic": "Java & OOP",
        "answers": [
          [
            0,
            1,
            2
          ]
        ],
        "explanation": "Phương thức static của interface có từ khóa static và có thân phương thức. Gọi qua tên interface, ví dụ MyInterface.make(). Lớp triển khai không kế thừa phương thức static này để override.",
        "reference": {
          "label": "Java Language Specification về interface",
          "url": "https://docs.oracle.com/javase/specs/jls/se25/html/jls-9.html#jls-9.4"
        },
        "prompt": "In Java (from jdk 1.8+), what is a static method in an interface? (Choose all correct answers)",
        "options": [
          "A static method in an interface is a method that has been implemented explicitly.",
          "A static method in an interface has the static keyword.",
          "Subclasses cannot override a static method in an interface.",
          "Subclasses can override a static method in an interface."
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "sourceNumber": "44."
      },
      {
        "number": 49,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Chủ động học từ cách người khác giao tiếp và điều chỉnh cách nói của mình tạo thành một vòng phản hồi. Ví dụ, nếu người nghe hỏi lại nhiều, có thể thử đổi cách diễn đạt ở lần sau.",
        "prompt": "Which of the following mindsets will always help you be more successful in your communication?",
        "options": [
          "See what other people do wrong so that I can avoid",
          "Always look at others with a positive eye",
          "Always see what I can learn from others and how I will communicate to be better",
          "Let's simplify the problem"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "45."
      },
      {
        "number": 50,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Theo cách nhóm của đề, ba kênh là giao diện web AWS Management Console, lệnh AWS CLI và mã dùng AWS SDK. AWS còn mô tả các giao diện như API và Tools for PowerShell, nên tổng số phụ thuộc cách phân nhóm.",
        "reference": {
          "label": "Tài liệu của Amazon EC2",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html"
        },
        "prompt": "How many ways to access Amazon EC2?",
        "options": [
          "2",
          "4",
          "3",
          "1"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "sourceNumber": "46.",
        "sourceAnswer": "The three ways to access Amazon EC2 are:\n1. AWS Management Console\n2. AWS Command Line Interface (CLI)\n3. AWS SDKs"
      }
    ]
  },
  {
    "id": 2,
    "source": "[2] 52 CÂU PRETEST.docx",
    "questions": [
      {
        "number": 1,
        "topic": "Quản lý dự án",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Ba ràng buộc kinh điển là phạm vi (scope), thời gian (time) và chi phí (cost). Truyền thông vẫn là hoạt động quản lý dự án, nhưng nằm ngoài bộ ba này.",
        "prompt": "Which of the following is not part of the triple constraint of project management?",
        "options": [
          "Meeting cost goals (triple constraint project management)",
          "Meeting scope goals (triple constraint project management)",
          "Meeting communications goals",
          "Meeting time goals (triple constraint project management)"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 2,
        "topic": "Mạng & Web",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Phía server có thể gọi socket.getInputStream().read() để đọc dữ liệu TCP từ client. write() là thao tác ghi trên OutputStream. read() có thể chờ nếu chưa có dữ liệu và trả -1 khi đến cuối luồng.",
        "prompt": "Question: In Socket TCP programming, when you want to receive data from the Client sent to the Server through the input stream (InputStream), which method to use?",
        "options": [
          "send()",
          "receive()",
          "write()",
          "read()"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 3,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Bcc là bản sao ẩn. Người ở trường Bcc vẫn nhận thư, còn người nhận khác không thấy địa chỉ Bcc trong các trường người nhận.",
        "reference": {
          "label": "Chuẩn thư điện tử về Cc và Bcc",
          "url": "https://www.rfc-editor.org/rfc/rfc5322#section-3.6.3"
        },
        "prompt": "Question: Enter your email address in the Bcc - Blind Carbon Copy field?",
        "options": [
          "Send a copy of the email to the recipient, allowing all other recipients to see this email address",
          "Send a copy of the email to the recipient, preventing other recipients from seeing this email address",
          "Copy the email into a confidential copy for archiving"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c."
        ]
      },
      {
        "number": 4,
        "topic": "Quản lý dự án",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Project management là áp dụng kiến thức, kỹ năng, công cụ và kỹ thuật để đáp ứng yêu cầu của một dự án. Program management điều phối nhiều dự án liên quan, còn portfolio management nhìn vào danh mục đầu tư và ưu tiên chiến lược.",
        "prompt": "________ is the application of knowledge, skills, tools, and techniques to project activities to meet project requirements.",
        "options": [
          "Project portfolio management",
          "Project management",
          "Program management",
          "Requirements management"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "Tài liệu chưa tô đáp án. Câu được chấm theo định nghĩa quản lý dự án."
      },
      {
        "number": 5,
        "topic": "Java & OOP",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Phép gán b *= a + 5 nhân b hiện tại với toàn bộ biểu thức a + 5. Với b = 20 và a = 10, kết quả là 20 × 15 = 300.",
        "prompt": "What is the resulting value of b?",
        "options": [
          "180",
          "330",
          "300",
          "130"
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "images": [
          "2-image1.png"
        ],
        "note": "Đáp án được tô trong tài liệu khác với kết quả khi kiểm tra kiến thức hoặc chạy theo mã."
      },
      {
        "number": 6,
        "topic": "Java & OOP",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "p và p.sub là hai package khác nhau. A là public nhưng B dùng tên ngắn A mà không có import p.A. Trình biên dịch không tìm thấy kiểu này. Có thể sửa bằng import p.A hoặc viết extends p.A.",
        "prompt": "",
        "options": [
          "Error at run time",
          "Throws an exception",
          "Class B",
          "Error at compile time"
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "images": [
          "2-image2.png"
        ]
      },
      {
        "number": 7,
        "topic": "Java & OOP",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Khai báo Class1 cls1 = null chưa dùng Class1 theo cách kích hoạt khởi tạo lớp. new Class2() khởi tạo BaseClass trước rồi đến Class2, nên hai khối static in lần lượt “super ” và “two ”.",
        "reference": {
          "label": "Đặc tả Java về khởi tạo lớp",
          "url": "https://docs.oracle.com/javase/specs/jls/se24/html/jls-12.html#jls-12.4.1"
        },
        "prompt": "",
        "options": [
          "It will print super and two",
          "It will print two and super",
          "It will print one, two and super",
          "None of the above",
          "It will print one, super and two"
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D.",
          "E."
        ],
        "images": [
          "2-image3.png"
        ]
      },
      {
        "number": 8,
        "topic": "Java & OOP",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "i nhận các giá trị 0, 3, 6 và 9 vì mỗi lượt tăng 3. Tổng ngay sau lượt cuối là 0 + 3 + 6 + 9 = 18. Khi i thành 12, điều kiện i < 10 sai. Nếu khai báo sum trong for như ví dụ, biến hết phạm vi sau vòng lặp.",
        "prompt": "",
        "options": [
          "17",
          "9",
          "20",
          "18"
        ],
        "optionLabels": [
          "  A.",
          "  B.",
          "  C.",
          "  D."
        ],
        "images": [
          "2-image4.png"
        ]
      },
      {
        "number": 9,
        "topic": "Java & OOP",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "ArrayList đánh chỉ số từ 0. Danh sách có hai phần tử nên chỉ số hợp lệ là 0 và 1. arr.size() trả 2, do đó arr.get(2) ném IndexOutOfBoundsException khi chạy.",
        "prompt": "",
        "options": [
          "It will throw an IndexOutOfBoundsException at run time.",
          "bbb",
          "It will not compile.",
          "null",
          "It will throw a NullPointerException at run time."
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D.",
          "E."
        ],
        "images": [
          "2-image5.png"
        ]
      },
      {
        "number": 10,
        "topic": "Java & OOP",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Điểm trung bình là 42,5 / 7, xấp xỉ 6,07. Bốn điểm đạt điều kiện >= trung bình là 8,0, 7,5, 9,0 và 8,0. count() trả long, và phép ép (int) hợp lệ với giá trị 4.",
        "prompt": "",
        "options": [
          "The method is error, because of casting from long (8 bytes) to int (4 bytes)",
          "Number of students returned is 4.",
          "Number of students with math scores greater than or equal to the average math score of all students.",
          "Number of students with math scores."
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "images": [
          "2-image6.png"
        ],
        "note": "File tô A, nhưng phép ép kiểu này hợp lệ và kết quả cụ thể là B. C mô tả tiêu chí đếm."
      },
      {
        "number": 11,
        "topic": "Java & OOP",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "MyException2 kế thừa MyException1, nên khối catch (MyException1 e) bắt ngoại lệ trước và in “Exception1”. Khối catch còn lại được bỏ qua, rồi finally in “Finally”.",
        "prompt": "",
        "options": [
          "Exception1  Dúng\nFinally",
          "Exception\nFinally",
          "Exception1\nException\nFinally",
          "Finally"
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "images": [
          "2-image7.png"
        ]
      },
      {
        "number": 12,
        "topic": "Java & OOP",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Trong constructor, super() gọi constructor không tham số của lớp cha. this() gọi một constructor khác trong cùng lớp. Lời gọi super() cần một constructor không tham số mà lớp con có quyền truy cập.",
        "prompt": "A statement for a constructor that invokes the no-args, default constructor in its superclass is:",
        "options": [
          "super();",
          "this",
          "descendent classes can not call constructors of their superclass.",
          "this.constructor();"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 13,
        "topic": "Lập trình di động",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Dart là ngôn ngữ dùng để viết ứng dụng Flutter. Flutter cung cấp bộ công cụ và các widget để xây dựng giao diện bằng Dart.",
        "reference": {
          "label": "Tài liệu kiến trúc Flutter",
          "url": "https://docs.flutter.dev/resources/architectural-overview"
        },
        "prompt": "What language does Flutter framework use?",
        "options": [
          "Java",
          "Dart",
          "Flutter",
          "Groove"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 14,
        "topic": "Java & OOP",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "ArrayList đánh chỉ số từ 0. Danh sách có hai phần tử nên chỉ số hợp lệ là 0 và 1. arr.size() trả 2, do đó arr.get(2) ném IndexOutOfBoundsException khi chạy.",
        "prompt": "What will the following code print when compiled and run?",
        "options": [
          "null",
          "It will throw an IndexOutOfBoundsException at run time.",
          "It will not compile.",
          "It will throw a NullPointerException at run time.",
          "bbb"
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D.",
          "E."
        ],
        "images": [
          "2-image8.png"
        ]
      },
      {
        "number": 15,
        "topic": "Java & OOP",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Thread.sleep(millis) làm luồng đang chạy tạm dừng trong khoảng thời gian được yêu cầu. join(millis) là chờ một luồng khác kết thúc đến giới hạn thời gian, còn yield() chỉ gợi ý nhường CPU.",
        "prompt": "How to suspend the current thread for the specified amount of time?",
        "options": [
          "Use stop(long millis) method",
          "Use yield(long millis) method",
          "Use join(long millis) method",
          "Use the sleep(long millis) method"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 16,
        "topic": "Java & OOP",
        "answers": [
          [
            0,
            1,
            2
          ]
        ],
        "explanation": "Default method có từ khóa default, có sẵn thân phương thức và có thể được lớp triển khai ghi đè. Phát biểu về static method đúng khi nói riêng về static, nhưng không mô tả default method.",
        "reference": {
          "label": "Java Language Specification về interface",
          "url": "https://docs.oracle.com/javase/specs/jls/se25/html/jls-9.html#jls-9.4"
        },
        "prompt": "In Java, what is the default method in an interface? (Choose all correct answers)",
        "options": [
          "A default method in an interface is a method that has been implemented explicitly(rõ ràng).",
          "Subclasses can override a default method in an interface.",
          "A default method in an interface has the default keyword.",
          "Subclasses cannot override a static method in an interface."
        ],
        "optionLabels": [
          "✅ A.",
          "✅ B.",
          "⬜ C.",
          "✅ D."
        ],
        "note": "Dấu tích trong tài liệu gốc bị nhầm. Phương án D nói về static method."
      },
      {
        "number": 17,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Theo cách nhóm của đề, ba kênh là giao diện web AWS Management Console, lệnh AWS CLI và mã dùng AWS SDK. AWS còn mô tả các giao diện như API và Tools for PowerShell, nên tổng số phụ thuộc cách phân nhóm.",
        "reference": {
          "label": "Tài liệu của Amazon EC2",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html"
        },
        "prompt": "How many ways to access Amazon EC2(Elastic Compute Cloud)?",
        "options": [
          "1",
          "3",
          "2",
          "4"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 18,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Lắng nghe trước giúp hiểu góc nhìn của hai bên. Sau đó đặt câu hỏi để xác nhận sự việc và nhu cầu, rồi đề xuất hướng giải quyết dựa trên thông tin đã làm rõ.",
        "prompt": "Which of the following procedures describes the most effective method of communicating conflict resolution when two of your colleagues are in conflict?",
        "options": [
          "Listen – Ask questions to gather information – Offer solutions",
          "Ask a question – Give a solution – Thanks",
          "Ask questions – Listen – Provide solutions",
          "Invite to sit – Listen – Offer solutions",
          "Split – Drink water – Listen – Ask questions – Offer solutions"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d.",
          "e."
        ]
      },
      {
        "number": 19,
        "topic": "Mạng & Web",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Thuộc tính style đặt CSS trực tiếp lên một phần tử. Ví dụ, <p style=\"color: red\"> áp dụng màu đỏ cho đoạn văn đó. class và id thường dùng để liên kết phần tử với bộ chọn CSS.",
        "prompt": "Which HTML attribute is used to define inline styles?",
        "options": [
          "class",
          "style",
          "id",
          "styles"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 20,
        "topic": "Lập trình di động",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Flutter là bộ công cụ UI đa nền tảng. Có thể viết giao diện bằng Dart và dùng chung một phần mã trên Android, iOS, web và desktop.",
        "reference": {
          "label": "Tài liệu kiến trúc Flutter",
          "url": "https://docs.flutter.dev/resources/architectural-overview"
        },
        "prompt": "What is Flutter framework?",
        "options": [
          "Web Framework",
          "Programming Language",
          "Javascript Framework",
          "Mobile UI Framework"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 21,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Amazon DynamoDB do AWS cung cấp. Đây là dịch vụ cơ sở dữ liệu NoSQL được quản lý, hỗ trợ mô hình khóa–giá trị và tài liệu.",
        "prompt": "DynamoDB is a service provided by...",
        "options": [
          "IBM",
          "Microsoft",
          "Oracle",
          "AWS (Amazone Web Services)"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 22,
        "topic": "Lập trình di động",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Mobile First ưu tiên thiết kế cho màn hình nhỏ và nhu cầu chính của người dùng di động. Sau đó có thể mở rộng bố cục cho màn hình lớn, chẳng hạn bằng media query với min-width.",
        "prompt": "What does Mobile First mean?",
        "options": [
          "Make web apps after mobile apps",
          "Programming Language",
          "Hybrid mobile app development",
          "Mobile first shifts the paradigm of a Web-site user experience"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "Lựa chọn được chấm là cách diễn đạt gần nhất với Mobile First trong file."
      },
      {
        "number": 23,
        "topic": "Quản lý dự án",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Scope là phạm vi công việc cần thực hiện để tạo ra kết quả bàn giao. Deliverables là các kết quả bàn giao, còn milestones là những mốc quan trọng để theo dõi tiến độ.",
        "prompt": "__________ refer(s) to all the work involved in creating the products of the project and the processes used to create them.",
        "options": [
          "Milestones",
          "Scope",
          "Product development",
          "Deliverables"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 24,
        "topic": "Lập trình di động",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "React Native, Flutter và NativeScript đều hỗ trợ phát triển ứng dụng di động đa nền tảng. Chúng có cơ chế render và tích hợp nền tảng riêng, nên không nên dùng “hybrid” để mặc định cả ba chạy UI qua WebView.",
        "prompt": "Which framework to develop Hybrid App?",
        "options": [
          "Flutter",
          "React Native",
          "All of above",
          "NativeScript"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "File dùng “Hybrid App” theo nghĩa rộng. Trong ngữ cảnh đó các lựa chọn đều là công cụ làm ứng dụng đa nền tảng."
      },
      {
        "number": 25,
        "topic": "Java & OOP",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Biến cục bộ j được khai báo nhưng chưa gán giá trị. Biểu thức i + j đọc j trước khi nó được khởi tạo, khiến Java báo lỗi biên dịch. Có thể sửa bằng cách gán j trước khi tính tổng.",
        "prompt": "",
        "options": [
          "You can't declare and initialize a variable in the same line of code",
          "The value of j is not initialized",
          "You can't initialize the variable i to 100",
          "Nothing is wrong"
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "images": [
          "2-image9.png"
        ]
      },
      {
        "number": 26,
        "topic": "Java & OOP",
        "answers": [],
        "explanation": "Hai phương thức cùng tên print nhưng khác danh sách tham số, nên đây là overload. m.print() gọi bản không tham số và in “print”. m.print('a') gọi bản nhận char và in “print a” ở dòng sau.",
        "prompt": "",
        "options": [],
        "optionLabels": [],
        "images": [
          "2-image10.png"
        ],
        "ungradedReason": "Ảnh trong file bị cắt ở phần phương án."
      },
      {
        "number": 27,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "EC2 cung cấp môi trường tính toán ảo gọi là instance. Bạn chọn hệ điều hành, cấu hình máy và các tài nguyên lưu trữ phù hợp cho từng instance.",
        "prompt": "Amazon EC2 provides the following feature:",
        "options": [
          "Provide only one type of database management system for the server",
          "Provide only one type of operating system for the server",
          "Virtual computing environments, known as instances",
          "Provide only one physical hard drive per instance"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 28,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "DynamoDB là cơ sở dữ liệu NoSQL được AWS quản lý. Dữ liệu được tổ chức theo bảng, item và attribute, với khóa chính để truy xuất dữ liệu.",
        "prompt": "What is DynamoDB?",
        "options": [
          "Is a relational database.",
          "Is a hosted NoSQL database.",
          "Is an API that connects data between a programming language and database.",
          "Is a storage service provided by AWS."
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ]
      },
      {
        "number": 29,
        "topic": "Java & OOP",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Nếu lớp con còn phương thức trừu tượng được kế thừa mà chưa có triển khai phù hợp, lớp con phải được khai báo abstract. Lớp cụ thể chỉ tạo được đối tượng khi mọi phương thức trừu tượng đã được triển khai.",
        "prompt": "In Java, a subclass of an abstract class may not implement the abstract methods of the parent class. So what is that subclass?",
        "options": [
          "That subclass is a final class.",
          "That subclass is an interface.",
          "That subclass is an abstract class.",
          "That subclass is a concrete class (not an abstract class)."
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ]
      },
      {
        "number": 30,
        "topic": "Java & OOP",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Interface Java có thể mở rộng một hoặc nhiều interface bằng extends, ví dụ interface C extends A, B {}. Các interface cha có thể ở package khác nếu truy cập được.",
        "prompt": "In Java, can an interface inherit from another interface?",
        "options": [
          "An interface can inherit only from one another interface.",
          "An interface cannot inherit from another interface.",
          "An interface can inherit from more than one interface.",
          "An interface can inherit from more than one interface but it has to be in the same package."
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ]
      },
      {
        "number": 31,
        "topic": "Java & OOP",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Quan hệ “is a” biểu diễn quan hệ kiểu con, ví dụ Dog là một Animal. Với lớp Java, quan hệ này thường được mô hình bằng kế thừa. Composition và aggregation mô tả quan hệ “has a”, ví dụ xe có động cơ.",
        "prompt": "A is a relationship is the best description for:",
        "options": [
          "Composition.",
          "Inheritance.",
          "Aggregation.",
          "Encapsulation."
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ]
      },
      {
        "number": 32,
        "topic": "Java & OOP",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Phép gán b *= a + 5 nhân b hiện tại với toàn bộ biểu thức a + 5. Với b = 20 và a = 10, kết quả là 20 × 15 = 300.",
        "prompt": "Given the following code:",
        "options": [
          "300.",
          "130.",
          "180.",
          "330."
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "code": "int a = 10, b = 20, c;\nb *= a + 5;",
        "promptAfter": "What is the resulting value of b?"
      },
      {
        "number": 33,
        "topic": "Lập trình di động",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Java và Kotlin đều có thể dùng để phát triển ứng dụng Android native. Dart thường đi với Flutter cho đa nền tảng, còn Swift và Objective-C thường dùng ở hệ sinh thái Apple.",
        "prompt": "What Language is Used to Develop Android Apps?",
        "options": [
          "Java or Dart.",
          "Object C or Swift.",
          "Java-Kotlin.",
          "Groove-Python."
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ]
      },
      {
        "number": 34,
        "topic": "Java & OOP",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Package là không gian tên dùng để nhóm các lớp và interface liên quan. Ví dụ, java.util nhóm nhiều kiểu tiện ích như ArrayList và HashMap.",
        "prompt": "To organize elements into groups we use",
        "options": [
          "Package",
          "Class va interface",
          "Class",
          "Component"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 35,
        "topic": "Java & OOP",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Override là ghi đè hành vi của phương thức đối tượng kế thừa, với chữ ký phù hợp ở lớp con. Overload là khai báo nhiều phương thức trùng tên nhưng có danh sách tham số khác nhau.",
        "prompt": "When you implement a method that is defined in a superclass, you ______ the original method.",
        "options": [
          "override",
          "call",
          "overload",
          "copy"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 36,
        "topic": "Java & OOP",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Task biểu diễn công việc cần làm, ví dụ một Runnable. Thread thực thi công việc. Một luồng trong thread pool có thể chạy nhiều task lần lượt, vì mỗi lần nó thực thi một tác vụ.",
        "prompt": "What is the difference between thread and Task?",
        "options": [
          "At a time, a thread can execute many tasks.",
          "Thread is not allowed to access the shared data of other threads in the same process.",
          "A thread is the flow of execution, from beginning to end, of a task. Task is an object that represents some work that needs to be done.",
          "In a program there must be at least one task, but there may be no threads (in the classical programming model)."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 37,
        "topic": "Mạng & Web",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "GET dùng để lấy dữ liệu và được định nghĩa là phương thức an toàn. POST thường dùng để gửi dữ liệu cho server xử lý, ví dụ tạo một bản ghi hoặc gửi biểu mẫu. Một API có thể dùng PUT hoặc PATCH cho những kiểu cập nhật phù hợp.",
        "prompt": "In general, you should use the Post method instead of the Get method when",
        "options": [
          "The request writes data to the server",
          "The request reads data from the server",
          "When you're transferring 4 KB or less of data",
          "You want users to be able to include parameters in their bookmarks"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 38,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            0,
            1
          ]
        ],
        "explanation": "Tiêu đề cho người nhận biết mục đích thư trước khi mở. Trong nội dung, nêu rõ yêu cầu hoặc hành động cần họ thực hiện, kèm thời hạn nếu có. Giọng điệu nên phù hợp quan hệ và bối cảnh công việc.",
        "prompt": "When writing an email, you should ... Choose 2 answers.",
        "options": [
          "State your requirements (if any) in the letter.",
          "Always specify the purpose of the message in the \"Subject\" field.",
          "Present it comfortably as e-mail is not a formal form of business correspondence.",
          "Use a different style and tone of voice than the recipient, never imitate their style"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 39,
        "topic": "Mạng & Web",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Địa chỉ IP xác định máy hoặc giao diện mạng. Số cổng TCP/UDP giúp hệ điều hành chuyển dữ liệu tới đúng dịch vụ trên máy đó. Ví dụ, cùng một IP có thể chạy HTTP ở cổng 80 và HTTPS ở cổng 443.",
        "prompt": "In the same computer with many applications running at the same time, which of the following parameters is often used to distinguish applications from each other?",
        "options": [
          "Domain name",
          "Port",
          "IP address",
          "None of above"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 40,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            0,
            1,
            2
          ]
        ],
        "explanation": "Thông điệp rõ giúp người nhận hiểu đúng, lắng nghe giúp xác nhận họ đang nghĩ gì, và xử lý linh hoạt giúp điều chỉnh khi tình huống thay đổi. Bằng cấp và địa vị không trực tiếp bảo đảm ba việc đó.",
        "prompt": "In your opinion, which of the following factors will determine your success in the communication process? Please choose 3 answers.",
        "options": [
          "The message conveyed(Truyền đạt) clearly",
          "Dexterity(Khéo léo) in handling communication situations",
          "Effective listening skills",
          "Degrees and qualifications",
          "Social status"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d.",
          "e."
        ]
      },
      {
        "number": 41,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Google Cloud Platform (GCP) là nền tảng điện toán đám mây của Google. Các dịch vụ ví dụ gồm Compute Engine và Cloud Storage.",
        "prompt": "Cloud Platform (GCP) is a cloud computing service provided by...",
        "options": [
          "Microsoft",
          "IBM",
          "AWS",
          "Google"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 42,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Agile tổ chức công việc theo các vòng ngắn và sớm giao phần chức năng có thể dùng. Nhóm lấy phản hồi rồi điều chỉnh các phần tăng thêm, phù hợp khi yêu cầu có thể thay đổi.",
        "prompt": "It's likely that the process model of preference for most software teams as we move into the 21st century will be",
        "options": [
          "Formal models",
          "Spiral models",
          "Agile, incremental models",
          "Linear sequential models"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 43,
        "topic": "Quản lý dự án",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Define Activities phân rã các gói công việc thành hoạt động để lập tiến độ. Kết quả gồm danh sách hoạt động, thuộc tính hoạt động và danh sách mốc. Sequence Activities dùng các hoạt động đó để xác định quan hệ trước sau.",
        "prompt": "Which of the following processes in Time Management that outputs include an activity list, activity attributes, a milestone list, and project management plan updates.",
        "options": [
          "activity sequencing",
          "defining activities",
          "planning schedule management",
          "estimating activity resources"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 44,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Cc gửi một bản sao công khai. Những người nhận thư nhìn thấy địa chỉ trong trường Cc. Nếu cần ẩn địa chỉ người nhận bản sao thì dùng Bcc.",
        "reference": {
          "label": "Chuẩn thư điện tử về Cc và Bcc",
          "url": "https://www.rfc-editor.org/rfc/rfc5322#section-3.6.3"
        },
        "prompt": "Enter your email address in the Cc - Carbon Copy section for what?",
        "options": [
          "Copy email into carbon paper for archiving",
          "Send a copy of the email to the recipient, allowing all other recipients to see this recipient's email address",
          "Send a copy of the email to the recipient, not allowing other recipients to see this recipient's email address"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c."
        ]
      },
      {
        "number": 45,
        "topic": "Java & OOP",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "p và p.sub là hai package khác nhau. A là public nhưng B dùng tên ngắn A mà không có import p.A. Trình biên dịch không tìm thấy kiểu này. Có thể sửa bằng import p.A hoặc viết extends p.A.",
        "prompt": "",
        "options": [
          "Error at run time",
          "Throws an exception",
          "Class B",
          "Error at compile time"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "images": [
          "2-image11.png"
        ]
      },
      {
        "number": 46,
        "topic": "Lập trình di động",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "React Native dùng mô hình lập trình của React để xây dựng ứng dụng native. Bạn mô tả giao diện bằng JavaScript hoặc TypeScript, còn các thành phần như View và Text được ánh xạ sang thành phần giao diện của nền tảng.",
        "reference": {
          "label": "Tài liệu React Native",
          "url": "https://reactnative.dev/"
        },
        "prompt": "What is React Native?",
        "options": [
          "Programming Language",
          "Javascript Framework",
          "Web Framework",
          "Database name"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 47,
        "topic": "Java & OOP",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Khai báo Class1 cls1 = null chưa dùng Class1 theo cách kích hoạt khởi tạo lớp. new Class2() khởi tạo BaseClass trước rồi đến Class2, nên hai khối static in lần lượt “super ” và “two ”.",
        "reference": {
          "label": "Đặc tả Java về khởi tạo lớp",
          "url": "https://docs.oracle.com/javase/specs/jls/se24/html/jls-12.html#jls-12.4.1"
        },
        "prompt": "",
        "options": [
          "It will print super and two",
          "It will print two and super",
          "It will print one, two and super",
          "None of the above",
          "It will print one, super and two"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d.",
          "e."
        ],
        "images": [
          "2-image12.png"
        ]
      },
      {
        "number": 48,
        "topic": "Java & OOP",
        "answers": [
          [
            0,
            1
          ]
        ],
        "explanation": "Lớp vô danh được khai báo và tạo đối tượng trong cùng một biểu thức, phù hợp cho một triển khai ngắn dùng tại chỗ. Tên nhị phân có dạng tên lớp bao ngoài, dấu $ và một dãy chữ số, ví dụ Main$1.",
        "reference": {
          "label": "Java Language Specification về tên nhị phân",
          "url": "https://docs.oracle.com/javase/specs/jls/se25/html/jls-13.html#jls-13.1"
        },
        "prompt": "In Java, what is an anonymous class? When should we use anonymous class? (Choose all correct answers)",
        "options": [
          "The anonymous class will be compiled with a name of the form \"EnclosingClass$n.class\", where \"n\" is a counter for anonymous classes in enclosing class",
          "An anonymous class is a class without a name, declared and instantiated(khởi tạo) at the same time, so it should be used when it is used only once",
          "An anonymous class is a class without a name, declared and instantiated at the same time, so it should be used when it is used many times",
          "An anonymous class is a class without a name, declared inside another class, and used as a normal class"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 49,
        "topic": "Lập trình di động",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Trong các lựa chọn, Java phù hợp cho Android, còn Objective-C và Swift dùng cho iOS. Ngày nay Kotlin cũng là lựa chọn phổ biến khi viết ứng dụng Android native.",
        "prompt": "Which language to develop Native Mobile App?",
        "options": [
          "Python",
          "Java, Object-C, Swift",
          "Javascript",
          "Typescript"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "Đề nêu Java cho Android, Objective-C và Swift cho iOS. Kotlin cũng có thể dùng cho Android."
      },
      {
        "number": 50,
        "topic": "Java & OOP",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "i nhận các giá trị 0, 3, 6 và 9 vì mỗi lượt tăng 3. Tổng ngay sau lượt cuối là 0 + 3 + 6 + 9 = 18. Khi i thành 12, điều kiện i < 10 sai. Nếu khai báo sum trong for như ví dụ, biến hết phạm vi sau vòng lặp.",
        "prompt": "What is the value of sum after executing this loop:",
        "options": [
          "17",
          "9",
          "20",
          "18"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "code": "for (int i = 0, sum = 0; i < 10; i += 3)\nsum += i;"
      },
      {
        "number": 51,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Chọn từ quen thuộc và phù hợp với người đọc giúp họ hiểu đúng nội dung và hành động cần làm. Tiếng lóng hoặc biệt ngữ có thể khiến người ngoài nhóm hiểu sai.",
        "prompt": "To create an effective message, which of the following guidelines would you follow?",
        "options": [
          "Choose suitable words that are easy to understand",
          "Use jargon(biệt ngữ) and local words",
          "Use confusing language",
          "Use slang(lóng)"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 52,
        "topic": "Quản lý dự án",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Scope Validation là xác nhận chính thức rằng kết quả bàn giao đáp ứng yêu cầu phạm vi. Khách hàng hoặc bên có thẩm quyền thường kiểm tra rồi ký chấp nhận các deliverable.",
        "prompt": "Scope ______ is often achieved by a customer inspection and then sign-off on key deliverables.",
        "options": [
          "Validation",
          "close-out",
          "Completion",
          "Acceptance"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      }
    ]
  },
  {
    "id": 3,
    "source": "[3] 48 CÂU PRETEST.docx",
    "questions": [
      {
        "number": 1,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Mô hình lớp của công nghệ phần mềm gồm nền tảng chất lượng (quality focus), quy trình (process), phương pháp (methods) và công cụ (tools). Manufacturing nằm ngoài bốn lớp này.",
        "prompt": "Which of the items listed below is not one of the software engineering layers?",
        "options": [
          "Manufacturing",
          "Tools",
          "Methods",
          "Process"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "code": "┌────────────────────┐\n│      Process       │\n├────────────────────┤\n│      Methods       │\n├────────────────────┤\n│      Tools         │\n├────────────────────┤\n│  Quality Focus     │\n└────────────────────┘",
        "sourceInstruction": "Select one:"
      },
      {
        "number": 2,
        "topic": "Mạng & Web",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Servlet xử lý HTTP trong Java thường kế thừa HttpServlet và triển khai doGet() hoặc doPost(). HttpServletRequest là interface biểu diễn yêu cầu, còn Servlet là interface của đặc tả Servlet.",
        "prompt": "A servlet is a Java class that extends the:",
        "options": [
          "HttpGenericServlet class",
          "HttpServletRequest class",
          "Servlet class",
          "HttpServlet class"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "note": "Trong các lựa chọn, HttpServlet là lớp cơ sở thường dùng cho servlet HTTP. Jakarta Servlet cũng có GenericServlet dùng độc lập giao thức."
      },
      {
        "number": 3,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Người sử dụng sản phẩm trực tiếp trải nghiệm các thao tác thực tế. Phản hồi của họ giúp nhóm thiết kế phát hiện điểm khó tìm, khó hiểu hoặc dễ thao tác sai.",
        "prompt": "Usability questionnaires are most meaningful to the interface designers when completed by. Select one:",
        "options": [
          "customers",
          "experienced programmers",
          "product users",
          "project managers"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 5,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Cc gửi một bản sao công khai. Những người nhận thư nhìn thấy địa chỉ trong trường Cc. Nếu cần ẩn địa chỉ người nhận bản sao thì dùng Bcc.",
        "reference": {
          "label": "Chuẩn thư điện tử về Cc và Bcc",
          "url": "https://www.rfc-editor.org/rfc/rfc5322#section-3.6.3"
        },
        "prompt": "Enter your email address in the Cc - Carbon Copy section for what?",
        "options": [
          "Send a copy of the email to the recipient, not allowing other recipients to see this recipient's email address",
          "Send a copy of the email to the recipient, allowing all other recipients to see this recipient's email address",
          "Copy email into carbon paper for archiving"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c."
        ],
        "sourceInstruction": "Select one:"
      },
      {
        "number": 6,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            0,
            1
          ]
        ],
        "explanation": "Để đạt đồng thuận, trưởng nhóm tạo cơ hội cho mọi người tham gia và cùng cân nhắc ý kiến, ưu và nhược điểm trước khi quyết định. Tự quyết một mình sẽ bỏ qua quá trình đó.",
        "prompt": "To achieve consensus on decisions in a group, the group leader needs? Select one or more:",
        "options": [
          "Everyone should be involved in the decision-making process",
          "Each person gives an opinion or the pros and cons of a goal-based decision needing to reach a certain consensus.",
          "Decide for yourself in the direction you think is right"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c."
        ]
      },
      {
        "number": 7,
        "topic": "Lập trình di động",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Flutter là bộ công cụ UI đa nền tảng. Có thể viết giao diện bằng Dart và dùng chung một phần mã trên Android, iOS, web và desktop.",
        "reference": {
          "label": "Tài liệu kiến trúc Flutter",
          "url": "https://docs.flutter.dev/resources/architectural-overview"
        },
        "prompt": "What is Flutter framework? Select one:",
        "options": [
          "Web Framework",
          "Javascript Framework",
          "Programming Language",
          "Mobile UI Framework"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 8,
        "topic": "Java & OOP",
        "answers": [],
        "explanation": "Package là không gian tên dùng để nhóm các lớp và interface liên quan. Ví dụ, java.util nhóm nhiều kiểu tiện ích như ArrayList và HashMap.",
        "prompt": "To organize elements into groups we use",
        "options": [],
        "optionLabels": [],
        "sourceAnswer": "Package",
        "ungradedReason": "File chỉ ghi một đáp án."
      },
      {
        "number": 9,
        "topic": "Java & OOP",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Trong ví dụ biến cục bộ, tên total phải được khai báo trước chỗ gán. Có thể viết int total = 100; hoặc khai báo int total; rồi gán total = 100; ở dòng sau.",
        "prompt": "What is wrong with this sequence of code?",
        "options": [
          "Nothing is wrong",
          "A variable must be declared before it can be used",
          "\"total\" is a reserved word",
          "Runtime error"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "code": "total = 100;\nint total;"
      },
      {
        "number": 10,
        "topic": "Mạng & Web",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Trong các thẻ cho sẵn, <b> thu hút sự chú ý và thường hiển thị chữ đậm. <strong> diễn đạt tầm quan trọng về ngữ nghĩa. Nếu chỉ muốn tạo kiểu, có thể dùng CSS font-weight.",
        "reference": {
          "label": "MDN về phần tử strong",
          "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/strong"
        },
        "prompt": "Choose the correct HTML element to define important(strong, bold) text?",
        "options": [
          "<a>",
          "<i>",
          "<b>",
          "<h1>"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "note": "Trong các thẻ có sẵn, <b> thường hiển thị chữ đậm. Trong HTML, <strong> dùng khi cần thể hiện tầm quan trọng về ngữ nghĩa."
      },
      {
        "number": 11,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Chủ động học từ cách người khác giao tiếp và điều chỉnh cách nói của mình tạo thành một vòng phản hồi. Ví dụ, nếu người nghe hỏi lại nhiều, có thể thử đổi cách diễn đạt ở lần sau.",
        "prompt": "Which of the following mindsets will always help you be more successful in your communication?",
        "options": [
          "Always see what I can learn from others and how I will communicate to be better",
          "Let's simplify the problem",
          "Always look at others with a positive eye",
          "See what other people do wrong so that I can avoid"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:"
      },
      {
        "number": 12,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "S3 là viết tắt của Simple Storage Service. Đây là dịch vụ lưu trữ đối tượng của AWS, tổ chức dữ liệu dưới dạng object trong bucket.",
        "prompt": "S3 in AWS is...",
        "options": [
          "Serialization Storage Service",
          "Simple Storage Service",
          "Shortly Storage Service",
          "Super Storage Service"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:"
      },
      {
        "number": 13,
        "topic": "Java & OOP",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Trong UML, generalization biểu diễn quan hệ giữa một lớp cụ thể và lớp tổng quát hơn. Ví dụ, Car kế thừa Vehicle và có thể được xem là một loại Vehicle.",
        "prompt": "Inheritance is also known as:",
        "options": [
          "Stereotyping",
          "Association",
          "Polymorphism",
          "Generalization"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 14,
        "topic": "Mạng & Web",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Đặt <link rel=\"stylesheet\" href=\"styles.css\"> trong <head> là cách thông thường để trình duyệt phát hiện và tải CSS sớm khi phân tích tài liệu.",
        "prompt": "Where in an HTML document is the correct place to refer to an external style sheet?",
        "options": [
          "In the <head> section",
          "In the <body> section",
          "Any where",
          "At the end of the document"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:"
      },
      {
        "number": 15,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Gặp trực tiếp giúp nghe từng bên, nhờ người phù hợp hỗ trợ có thể hữu ích khi cần hòa giải, và nhận lỗi khi mình có trách nhiệm giúp nhóm tập trung vào cách xử lý. Vì cả ba hành động đều có thể giúp, lựa chọn tổng hợp phù hợp nhất.",
        "prompt": "If you are the leader of the group, which of the following can resolve conflicts in the group?",
        "options": [
          "Ask a more reputable person to find out the cause and find a solution",
          "All is correct",
          "Be willing to admit fault, if you are the one at fault.",
          "Meet the members directly to ask for the reason"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "note": "Bộ 3 tô lựa chọn nhận lỗi. Cả ba hành động đều có thể phù hợp với từng tình huống."
      },
      {
        "number": 16,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Số dòng mã có thể đo dễ dàng bằng công cụ khi đã có mã nguồn. Cần thống nhất quy ước đếm, chẳng hạn có tính dòng trống và chú thích hay không. Kết quả còn phụ thuộc ngôn ngữ và cách viết mã.",
        "prompt": "Which of following are advantages of using LOC (lines of code) as a size-oriented metric?",
        "options": [
          "LOC is easily computed.",
          "LOC can be computed before a design is completed.",
          "LOC is a language dependent measure.",
          "LOC is a language independent measure."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:"
      },
      {
        "number": 17,
        "topic": "Quản lý dự án",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Critical Path Method (CPM) tìm chuỗi hoạt động phụ thuộc có tổng thời lượng dài nhất để ước lượng thời gian tối thiểu của dự án. Nếu hoạt động trên đường găng trễ và không có độ dự trữ, ngày hoàn thành dự án có thể trễ.",
        "prompt": "____________ is a network diagramming technique used to predict total project duration.",
        "options": [
          "Critical path method",
          "A Gantt chart",
          "PERT",
          "Crashing"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "note": "Đề dùng thuật ngữ Critical Path Method. PERT cũng dùng mạng hoạt động nhưng thường kết hợp các ước lượng thời lượng để phản ánh độ bất định."
      },
      {
        "number": 18,
        "topic": "Quản lý dự án",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Define Activities phân rã các gói công việc thành hoạt động để lập tiến độ. Kết quả gồm danh sách hoạt động, thuộc tính hoạt động và danh sách mốc. Sequence Activities dùng các hoạt động đó để xác định quan hệ trước sau.",
        "prompt": "Which of the following processes in Time Management that outputs include an activity list, activity attributes, a milestone list, and project management plan updates. Select one:",
        "options": [
          "planning schedule management",
          "activity sequencing",
          "estimating activity resources",
          "defining activities"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 19,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            1,
            2
          ],
          [
            1,
            3
          ]
        ],
        "explanation": "Quan sát và lắng nghe giúp người trình bày biết người nghe có theo kịp hay không. Cách trình bày thân thiện hoặc trang trọng có thể phù hợp tùy bối cảnh. Có hai cặp được chấp nhận khi mỗi cặp có lựa chọn quan sát và lắng nghe.",
        "prompt": "Which of the following guidelines should you follow to ensure successful communication? Please choose 2 answers. Select one or more:",
        "options": [
          "Just thank your listeners when they ask questions.",
          "Observe and listen to see if people are paying attention to the information you present.",
          "Presented in a dignified(trang trọng) manner.",
          "Presented in a friendly manner."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "Các bộ đề tô khác nhau ở lựa chọn về cách trình bày. Câu này chấp nhận cả hai cách nếu đi kèm quan sát và lắng nghe."
      },
      {
        "number": 20,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Amazon S3 lưu dữ liệu theo đối tượng. Mỗi object nằm trong một bucket và được xác định trong bucket bằng một key. Ví dụ, ứng dụng có thể lưu ảnh người dùng vào S3 mà không cần gắn ổ đĩa riêng cho từng máy chủ.",
        "prompt": "What is Amazon S3? (Simple Storage Service)",
        "options": [
          "Is an object storage service that offers industry-leading scalability, data availability, security, and performance.",
          "Is a storage hard drive provided by AWS.",
          "Is an object storage service that does not allow to industry-leading scalability, data availability, security, and performance.",
          "Is storage hard drive that offers industry-leading scalability, data availability, security, and performance."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:"
      },
      {
        "number": 21,
        "topic": "Mạng & Web",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "GET dùng để lấy dữ liệu và được định nghĩa là phương thức an toàn. POST thường dùng để gửi dữ liệu cho server xử lý, ví dụ tạo một bản ghi hoặc gửi biểu mẫu. Một API có thể dùng PUT hoặc PATCH cho những kiểu cập nhật phù hợp.",
        "prompt": "In general, you should use the Post method instead of the Get method when Select one:",
        "options": [
          "When you're transferring 4 KB or less of data",
          "The request writes data to the server",
          "You want users to be able to include parameters in their bookmarks",
          "The request reads data from the server"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 22,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Theo cách phân loại trong giáo trình Pressman, QFD có normal (được nêu trực tiếp), expected (được ngầm kỳ vọng) và exciting (tạo bất ngờ tích cực). Mandatory không phải một tên nhóm riêng trong cách phân loại này.",
        "reference": {
          "label": "Giáo trình Pressman, mục Quality Function Deployment",
          "url": "https://mlsu.ac.in/econtents/16_EBOOK-7th_ed_software_engineering_a_practitioners_approach_by_roger_s._pressman_.pdf#page=160"
        },
        "prompt": "Which of the following is not one of the requirement classifications used in Quality Function Deployment (QFD)? (exciting, mandatory, normal)",
        "options": [
          "expected (Chat)",
          "exciting (Đáp án gốc)",
          "mandatory",
          "normal"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "note": "File tô cả A và B, trong đó B ghi “Đáp án gốc”. Phần giải thích dùng phân loại QFD trong giáo trình Pressman."
      },
      {
        "number": 23,
        "topic": "Java & OOP",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Nếu x > 0, nhánh ngoài trả 1. Nếu x không dương, biểu thức trong trả 0 khi x bằng 0, còn lại trả -1. Vì vậy cả ba phát biểu về dấu của x đều đúng.",
        "prompt": "If x is an integer, the expression (x > 0) ? 1 : ((x == 0) ? 0 : -1)",
        "options": [
          "Has the value 1 if x is greater than 0",
          "Has the value 0 if x is equal to 0",
          "All of the above",
          "Has the value -1 if x is less than 0"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 24,
        "topic": "Java & OOP",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Đóng gói gom dữ liệu và hành vi vào cùng một đối tượng. Chẳng hạn, số dư có thể là trường private và chỉ thay đổi qua deposit() hoặc withdraw() để đối tượng kiểm soát dữ liệu hợp lệ.",
        "prompt": "Data encapsulation means",
        "options": [
          "Putting all the data inside the program code",
          "Archiving data to a file so it can later be read back in",
          "Storing an object's data in its instance variables with access through its methods",
          "Putting some information in a time capsule and burying it in your backyard"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 25,
        "topic": "Mạng & Web",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Thuộc tính style đặt CSS trực tiếp lên một phần tử. Ví dụ, <p style=\"color: red\"> áp dụng màu đỏ cho đoạn văn đó. class và id thường dùng để liên kết phần tử với bộ chọn CSS.",
        "prompt": "Which HTML attribute is used to define inline styles? Select one:",
        "options": [
          "class",
          "styles",
          "id",
          "style"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 26,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Hãy nghe hết góp ý và hỏi ví dụ cụ thể để xác định điểm có thể cải thiện. Bạn có thể xem xét phần góp ý hợp lý trước khi quyết định cách phản hồi hoặc điều chỉnh.",
        "prompt": "When everyone criticizes you, what is your reaction? Select one:",
        "options": [
          "all are correct",
          "Feeling very angry, because you hate being looked down on the most",
          "Unmoved, you know what's right, no one can change your mind",
          "The expression on your face is very happy because thanks to them you know what your flaws are"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "File tô A. Nếu mục tiêu là phản hồi mang tính xây dựng, D là lựa chọn phù hợp nhất trong các phương án."
      },
      {
        "number": 27,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Hướng người về phía người nói, nhìn phù hợp và gật đầu đúng lúc cho thấy bạn đang theo dõi. Đây là ví dụ về lắng nghe chủ động. Điều chỉnh giao tiếp bằng mắt theo bối cảnh và sự thoải mái của hai bên.",
        "prompt": "In your opinion, what is the sitting position that shows you are a professional listener? Select one:",
        "options": [
          "Eyes looking straight, hands on the table",
          "Eyes looking straight, body leaning forward",
          "Eyes looking straight, back against the chair, legs crossed",
          "Eyes looking straight, body facing forward, hands resting on the table, head nodding according to the story"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "Theo đáp án tình huống trong tài liệu. Các dấu hiệu lắng nghe có thể thay đổi tùy bối cảnh."
      },
      {
        "number": 28,
        "topic": "Java & OOP",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Biến cục bộ j được khai báo nhưng chưa gán giá trị. Biểu thức i + j đọc j trước khi nó được khởi tạo, khiến Java báo lỗi biên dịch. Có thể sửa bằng cách gán j trước khi tính tổng.",
        "prompt": "What is wrong with this code?",
        "options": [
          "You can't declare and initialize a variable in the same line of code",
          "The value of j is not initialized",
          "Nothing is wrong",
          "You can't initialize the variable i to 100"
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "code": "int i, j, sum;\ni= 100;\nsum = i + j;"
      },
      {
        "number": 29,
        "topic": "Mạng & Web",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "TCP cung cấp luồng byte tin cậy theo thứ tự hoặc báo lỗi kết nối. UDP gửi datagram riêng lẻ, nên gói có thể mất, lặp hoặc đến sai thứ tự. UDP có trường checksum để phát hiện lỗi. IPv4 cho phép bỏ kiểm tra checksum UDP trong một số trường hợp.",
        "reference": {
          "label": "Chuẩn TCP của IETF",
          "url": "https://www.rfc-editor.org/rfc/rfc9293.html#section-2.2"
        },
        "prompt": "Socket Programming: What are major differences between UDP and TCP protocols? Select one or more:",
        "options": [
          "TCP is best for speed demanding applications; UDP is best for applications that require reliability.",
          "TCP ensures that data arrives exactly as it was sent; UDP does not guarantee data transfer, packets may be lost.",
          "TCP is faster than UDP, because TCP has good control over error checking of data streams, tracking data packets.",
          "UDP is faster than TCP, because UDP does not provide error checking and does not control the flow of data."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "Bộ 3 tô thêm một lựa chọn nói UDP không kiểm tra lỗi. UDP có checksum nên câu này chấm theo khác biệt về độ tin cậy."
      },
      {
        "number": 30,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Độ phức tạp chu trình đo số đường thực thi độc lập tuyến tính qua đồ thị luồng điều khiển. Ví dụ, hàm có một câu if đơn giản có hai đường cơ sở, ứng với điều kiện đúng và sai.",
        "prompt": "The cyclomatic complexity metric provides the designer with information regarding the number of. Select one:",
        "options": [
          "statements in the program",
          "errors in the program",
          "independent logic paths in the program",
          "cycles in the program"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 31,
        "topic": "Java & OOP",
        "answers": [],
        "explanation": "File đánh dấu B. 18. Vì phần mã trong file này trống, có thể đối chiếu câu về vòng lặp ở bộ 2 để xem cách cộng 0 + 3 + 6 + 9.",
        "prompt": "What is the value of sum after executing this loop:",
        "options": [
          "17",
          "18",
          "20",
          "9"
        ],
        "optionLabels": [
          "A.",
          "B.",
          "C.",
          "D."
        ],
        "ungradedReason": "Vị trí ảnh trong file không có đoạn mã để đọc."
      },
      {
        "number": 32,
        "topic": "Lập trình di động",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "React Native, Flutter và NativeScript đều hỗ trợ phát triển ứng dụng di động đa nền tảng. Chúng có cơ chế render và tích hợp nền tảng riêng, nên không nên dùng “hybrid” để mặc định cả ba chạy UI qua WebView.",
        "prompt": "Which framework to develop Hybrid App?",
        "options": [
          "React Native",
          "All of above",
          "NativeScript",
          "Flutter"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "note": "File tô Flutter. Nếu hiểu “Hybrid App” theo nghĩa rộng của câu, cả ba lựa chọn đều hỗ trợ ứng dụng di động đa nền tảng."
      },
      {
        "number": 33,
        "topic": "Java & OOP",
        "answers": [],
        "explanation": "Cú pháp for cần ba phần phân cách bằng hai dấu chấm phẩy. Đoạn này có thêm dấu chấm phẩy và tách toán tử += thành + =, nên không biên dịch. Nếu viết lại vòng lặp với i = 0, bước tăng 3 và điều kiện i < 10, tổng dự kiến là 18.",
        "prompt": "What is the value of sum after executing this loop:",
        "options": [
          "20"
        ],
        "optionLabels": [
          "C."
        ],
        "code": "for( int i = 0 ; sum = 0; i < 10 ; i + = 3 )\nsum + = i;",
        "ungradedReason": "File chỉ ghi phương án C và đoạn mã có lỗi cú pháp."
      },
      {
        "number": 34,
        "topic": "Mạng & Web",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Socket là một đầu mút giao tiếp trên mạng. Ví dụ, khi một client kết nối TCP tới server, mỗi đầu giữ một socket để gửi và nhận dữ liệu.",
        "prompt": "What is a socket? Select one:",
        "options": [
          "A socket is one endpoint of a two-way communication link between two programs running on the network.",
          "A socket is a client program that runs on a computer on the internet.",
          "A socket is a server program that runs on a computer on the internet.",
          "Socket provides a number of services for clients to connect to and use."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 35,
        "topic": "Java & OOP",
        "answers": [],
        "explanation": "Kế thừa, trừu tượng hóa, đa hình và đóng gói đều thường được trình bày là bốn trụ cột OOP. File tô “Abstraction”, nhưng trừu tượng hóa vẫn là một trong bốn khái niệm đó.",
        "prompt": "Choose the 1 item below that is not typically listed as a major component of object oriented languages:",
        "options": [
          "Inheritance",
          "Abstraction",
          "Polymorphism",
          "Encapsulation"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:",
        "ungradedReason": "Cả bốn phương án trong file đều là khái niệm cốt lõi của OOP."
      },
      {
        "number": 36,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Văn bản giúp trình bày ý tưởng phức tạp theo cấu trúc để người đọc có thể đọc lại và đối chiếu. Trao đổi trực tiếp phù hợp hơn nếu cần phản hồi nhanh hoặc hỏi đáp liên tục.",
        "prompt": "When is written communication more appropriate than face-to-face communication? Select one:",
        "options": [
          "When you want to avoid talking to someone.",
          "When you want to ask a lot of questions.",
          "When you want to quickly get a reply on a problem.",
          "When you want to present a complex idea."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 37,
        "topic": "Java & OOP",
        "answers": [],
        "explanation": "ArrayList đánh chỉ số từ 0. Danh sách có hai phần tử nên chỉ số hợp lệ là 0 và 1. arr.size() trả 2, do đó arr.get(2) ném IndexOutOfBoundsException khi chạy.",
        "prompt": "What will the following code print when compiled and run?",
        "options": [
          "It will throw an IndexOutOfBoundsException at run time."
        ],
        "optionLabels": [
          "D."
        ],
        "code": "import java.util.ArrayList;\npublic class Main {\npublic static void main (String[] args) throws Exception { ArrayList<String> arr = new ArrayList<>();\narr.add(\"aaa\");\narr.add (\"bbb\");\nSystem.out.println (arr.get(arr.size()));\n}\n}",
        "ungradedReason": "File chỉ ghi phương án D."
      },
      {
        "number": 38,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "EC2 cung cấp môi trường tính toán ảo gọi là instance. Bạn chọn hệ điều hành, cấu hình máy và các tài nguyên lưu trữ phù hợp cho từng instance.",
        "prompt": "Amazon EC2 provides the following feature: Select one:",
        "options": [
          "Virtual computing environments, known as instances",
          "Provide only one type of operating system for the server",
          "Provide only one type of database management system for the server",
          "Provide only one physical hard drive per instance"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 39,
        "topic": "Quản lý dự án",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Responsibility Assignment Matrix ánh xạ công việc trong WBS với người hoặc vai trò chịu trách nhiệm. Ví dụ, bảng RACI phân biệt người thực hiện, người chịu trách nhiệm cuối cùng, người được tham vấn và người được thông báo.",
        "prompt": "A  ____________ maps the work of a project, as described in the WBS(Work Breakdown Structure), to the people responsible for performing the work. Select one:",
        "options": [
          "Responsibility assignment matrix",
          "Resource histogram",
          "Work definition and assignment process",
          "Project organizational chart"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 40,
        "topic": "Lập trình di động",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Phát triển đa nền tảng hướng tới chạy ứng dụng trên nhiều hệ điều hành, ví dụ Android và iOS, với một phần mã dùng chung. Hybrid và các hướng dùng UI native hoặc tự vẽ là các cách triển khai khác nhau.",
        "prompt": "What does Cross-platform mobile development mean? Select one:",
        "options": [
          "Hybrid mobile app development",
          "The creation of software applications that are compatible with multiple mobile operating systems",
          "Progressive web apps",
          "Rapid mobile app development"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 41,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Theo cách nhóm của đề, ba kênh là giao diện web AWS Management Console, lệnh AWS CLI và mã dùng AWS SDK. AWS còn mô tả các giao diện như API và Tools for PowerShell, nên tổng số phụ thuộc cách phân nhóm.",
        "reference": {
          "label": "Tài liệu của Amazon EC2",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html"
        },
        "prompt": "How many ways to access Amazon EC2?",
        "options": [
          "2",
          "3",
          "4",
          "1"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:"
      },
      {
        "number": 42,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Lớp triển khai một interface biểu diễn quan hệ Realization trong UML, thường vẽ nét đứt với đầu tam giác rỗng hướng về interface. Generalization dùng cho quan hệ kế thừa giữa các kiểu cùng loại.",
        "prompt": "What kind of relationship should be used to model the connection between an interface and a class?",
        "options": [
          "Association",
          "Realization",
          "Generalization",
          "Dependency"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 43,
        "topic": "Java & OOP",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Task biểu diễn công việc cần làm, ví dụ một Runnable. Thread thực thi công việc. Một luồng trong thread pool có thể chạy nhiều task lần lượt, vì mỗi lần nó thực thi một tác vụ.",
        "prompt": "What is the difference between thread and Task? Select one:",
        "options": [
          "A thread is the flow of execution, from beginning to end, of a task. Task is an object that represents some work that needs to be done.",
          "In a program there must be at least one task, but there may be no threads (in the classical programming model).",
          "At a time, a thread can execute many tasks.",
          "Thread is not allowed to access the shared data of other threads in the same process."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 44,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Agile tổ chức công việc theo các vòng ngắn và sớm giao phần chức năng có thể dùng. Nhóm lấy phản hồi rồi điều chỉnh các phần tăng thêm, phù hợp khi yêu cầu có thể thay đổi.",
        "prompt": "It's likely that the process model of preference for most software teams as we move into the 21st century will be. Select one:",
        "options": [
          "Spiral models",
          "Formal models",
          "Linear sequential models",
          "Agile, incremental models"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 45,
        "topic": "Mạng & Web",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Một server có thể xử lý kết nối của nhiều client. Mỗi kết nối một luồng là cách triển khai trong ví dụ của đề. Server cũng có thể dùng thread pool hoặc I/O bất đồng bộ để xử lý nhiều kết nối.",
        "prompt": "What conditions does the Client - Server model satisfy? Select one:",
        "options": [
          "A server can serve multiple clients. The connection to each client is handled by one thread",
          "A server only serves the request of a client.",
          "A client can serve multiple Servers. The connection to each server is handled by one thread",
          "A client only serves the request of a server."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 46,
        "topic": "Quản lý dự án",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "SPI = EV/PV = 1,10. Giá trị công việc đã làm cao hơn kế hoạch nên dự án đi trước tiến độ. CPI = EV/AC = 0,95. Chi phí thực tế lớn hơn giá trị đạt được nên dự án vượt ngân sách cho phần việc đã làm.",
        "reference": {
          "label": "Cách đọc SPI và CPI của PMI",
          "url": "https://www.pmi.org/learning/library/project-management-middle-five-stages-6969"
        },
        "prompt": "If a project is halfway completed, its schedule performance index is 110 percent, and its cost performance index is 95 percent, how is it progressing? Select one:",
        "options": [
          "It is ahead of schedule and over budget.",
          "It is behind schedule and under budget.",
          "It is behind schedule and over budget",
          "It is ahead of schedule and under budget."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "File tô D. Khi tính theo SPI và CPI, phương án A mới khớp."
      },
      {
        "number": 47,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Amazon Relational Database Service (Amazon RDS) là dịch vụ cơ sở dữ liệu quan hệ được quản lý của AWS. Dịch vụ hỗ trợ các việc vận hành như sao lưu và bảo trì cho các hệ quản trị được hỗ trợ.",
        "prompt": "RDS is a service provided by...",
        "options": [
          "IBM",
          "Google",
          "Microsoft",
          "AWS"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "sourceInstruction": "Select one:"
      },
      {
        "number": 48,
        "topic": "Java & OOP",
        "answers": [],
        "explanation": "Trong đoạn mã hiển thị, System.out.print(\"super \") nằm ngoài lớp, còn lệnh in “one” nằm trực tiếp trong thân lớp, ngoài khối hoặc phương thức. Java báo lỗi biên dịch. Nếu cả hai lệnh được đưa vào đúng khối static, phiên bản hợp lệ sẽ in “super two”.",
        "prompt": "",
        "options": [
          "None of the above"
        ],
        "optionLabels": [
          "D."
        ],
        "code": "class BaseClass{\nstatic {\n}\n}\nSystem.out.print (\"super \");\nclass Class1{\nstatic {\n}\nSystem.out.print (\"one \");\n}\nclass Class2 extends BaseClass{\nstatic {\nSystem.out.print (\"two \");\n}  }\npublic class Main{  public static void main (String[] args) {\nClass1 cls1 = null;\nClass2 cls2 = new Class2 ();\n}  }",
        "ungradedReason": "File chỉ ghi phương án D. None of the above."
      }
    ]
  },
  {
    "id": 4,
    "source": "[4] 47 CÂU PRETEST.pdf",
    "questions": [
      {
        "number": 1,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Mô hình lớp của công nghệ phần mềm gồm nền tảng chất lượng (quality focus), quy trình (process), phương pháp (methods) và công cụ (tools). Manufacturing nằm ngoài bốn lớp này.",
        "prompt": "Which of the items listed below is not one of the software engineering layers?",
        "options": [
          "Manufacturing",
          "Tools",
          "Methods",
          "Process"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 2,
        "topic": "Mạng & Web",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Servlet xử lý HTTP trong Java thường kế thừa HttpServlet và triển khai doGet() hoặc doPost(). HttpServletRequest là interface biểu diễn yêu cầu, còn Servlet là interface của đặc tả Servlet.",
        "prompt": "A servlet is a Java class that extends the:",
        "options": [
          "HttpGenericServlet class",
          "HttpServletRequest class",
          "Servlet class",
          "HttpServlet class"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "Trong các lựa chọn, HttpServlet là lớp cơ sở thường dùng cho servlet HTTP. Jakarta Servlet cũng có GenericServlet dùng độc lập giao thức."
      },
      {
        "number": 3,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Người sử dụng sản phẩm trực tiếp trải nghiệm các thao tác thực tế. Phản hồi của họ giúp nhóm thiết kế phát hiện điểm khó tìm, khó hiểu hoặc dễ thao tác sai.",
        "prompt": "Usability questionnaires are most meaningful to the interface designers when completed by",
        "options": [
          "customers",
          "experienced programmers",
          "product users",
          "project managers"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 4,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Cc gửi một bản sao công khai. Những người nhận thư nhìn thấy địa chỉ trong trường Cc. Nếu cần ẩn địa chỉ người nhận bản sao thì dùng Bcc.",
        "reference": {
          "label": "Chuẩn thư điện tử về Cc và Bcc",
          "url": "https://www.rfc-editor.org/rfc/rfc5322#section-3.6.3"
        },
        "prompt": "Enter your email address in the Cc - Carbon Copy section for what?",
        "options": [
          "Send a copy of the email to the recipient, not allowing other recipients to see this recipient's email address",
          "Send a copy of the email to the recipient, allowing all other recipients to see this recipient's email address",
          "Copy the mail onto carbon paper for archiving"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c."
        ],
        "note": "Bản PDF tô nhầm mô tả của trường Bcc. Cc hiện địa chỉ người nhận bản sao."
      },
      {
        "number": 5,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            0,
            1
          ]
        ],
        "explanation": "Để đạt đồng thuận, trưởng nhóm tạo cơ hội cho mọi người tham gia và cùng cân nhắc ý kiến, ưu và nhược điểm trước khi quyết định. Tự quyết một mình sẽ bỏ qua quá trình đó.",
        "prompt": "To achieve consensus on decisions in a group, the group leader needs?",
        "options": [
          "Everyone should be involved in the decision-making process",
          "Each person gives an opinion or the pros and cons of a goal-based decision, needing to reach a certain consensus.",
          "Decide for yourself in the direction you think is right"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c."
        ]
      },
      {
        "number": 6,
        "topic": "Lập trình di động",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Flutter là bộ công cụ UI đa nền tảng. Có thể viết giao diện bằng Dart và dùng chung một phần mã trên Android, iOS, web và desktop.",
        "reference": {
          "label": "Tài liệu kiến trúc Flutter",
          "url": "https://docs.flutter.dev/resources/architectural-overview"
        },
        "prompt": "What is the Flutter framework?",
        "options": [
          "Web Framework",
          "Javascript Framework",
          "Programming Language",
          "Mobile UI Framework"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 7,
        "topic": "Java & OOP",
        "answers": [],
        "explanation": "Package là không gian tên dùng để nhóm các lớp và interface liên quan. Ví dụ, java.util nhóm nhiều kiểu tiện ích như ArrayList và HashMap.",
        "prompt": "To organize elements into groups, we use",
        "options": [],
        "optionLabels": [],
        "sourceAnswer": "a. Package",
        "ungradedReason": "File chỉ ghi một đáp án."
      },
      {
        "number": 8,
        "topic": "Java & OOP",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Trong ví dụ biến cục bộ, tên total phải được khai báo trước chỗ gán. Có thể viết int total = 100; hoặc khai báo int total; rồi gán total = 100; ở dòng sau.",
        "prompt": "What is wrong with this sequence of code?",
        "options": [
          "Nothing is wrong",
          "A variable must be declared before it can be used",
          "\"Total\" is a reserved word",
          "Runtime error"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "code": "total = 100;\nint total;"
      },
      {
        "number": 9,
        "topic": "Mạng & Web",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Trong các thẻ cho sẵn, <b> thu hút sự chú ý và thường hiển thị chữ đậm. <strong> diễn đạt tầm quan trọng về ngữ nghĩa. Nếu chỉ muốn tạo kiểu, có thể dùng CSS font-weight.",
        "reference": {
          "label": "MDN về phần tử strong",
          "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/strong"
        },
        "prompt": "Choose the correct HTML element to define important text.",
        "options": [
          "<a>",
          "<i>",
          "<b>",
          "<h1>"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "Trong các thẻ có sẵn, <b> thường hiển thị chữ đậm. Trong HTML, <strong> dùng khi cần thể hiện tầm quan trọng về ngữ nghĩa."
      },
      {
        "number": 10,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Chủ động học từ cách người khác giao tiếp và điều chỉnh cách nói của mình tạo thành một vòng phản hồi. Ví dụ, nếu người nghe hỏi lại nhiều, có thể thử đổi cách diễn đạt ở lần sau.",
        "prompt": "Which of the following mindsets will always help you be more successful in your communication?",
        "options": [
          "Always see what I can learn from others and how I will communicate to be better.",
          "Let's simplify the problem",
          "Always look at others with a positive eye",
          "See what other people do wrong so that I can avoid it."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 11,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "S3 là viết tắt của Simple Storage Service. Đây là dịch vụ lưu trữ đối tượng của AWS, tổ chức dữ liệu dưới dạng object trong bucket.",
        "prompt": "S3 in AWS is…",
        "options": [
          "Serialization Storage Service",
          "Simple Storage Service",
          "Shortly Storage Service",
          "Super Storage Service"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 12,
        "topic": "Java & OOP",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Trong UML, generalization biểu diễn quan hệ giữa một lớp cụ thể và lớp tổng quát hơn. Ví dụ, Car kế thừa Vehicle và có thể được xem là một loại Vehicle.",
        "prompt": "Inheritance is also known as:",
        "options": [
          "Stereotyping",
          "Association",
          "Polymorphism",
          "Generalization"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 13,
        "topic": "Mạng & Web",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Đặt <link rel=\"stylesheet\" href=\"styles.css\"> trong <head> là cách thông thường để trình duyệt phát hiện và tải CSS sớm khi phân tích tài liệu.",
        "prompt": "Where in an HTML document is the correct place to refer to an external style sheet?",
        "options": [
          "In the <head> section",
          "In the <body> section",
          "Any where",
          "At the end of the document"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 14,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Gặp trực tiếp giúp nghe từng bên, nhờ người phù hợp hỗ trợ có thể hữu ích khi cần hòa giải, và nhận lỗi khi mình có trách nhiệm giúp nhóm tập trung vào cách xử lý. Vì cả ba hành động đều có thể giúp, lựa chọn tổng hợp phù hợp nhất.",
        "prompt": "If you are the leader of the group, which of the following can resolve conflicts in the group",
        "options": [
          "Ask a more reputable person to find out the cause and find a solution",
          "All is correct",
          "Be willing to admit fault if you are the one at fault.",
          "Meet the members directly to ask for the reason."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "Bộ 4 tô lựa chọn nhận lỗi. Cả ba hành động đều có thể phù hợp với từng tình huống."
      },
      {
        "number": 15,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Số dòng mã có thể đo dễ dàng bằng công cụ khi đã có mã nguồn. Cần thống nhất quy ước đếm, chẳng hạn có tính dòng trống và chú thích hay không. Kết quả còn phụ thuộc ngôn ngữ và cách viết mã.",
        "prompt": "Which of the following are advantages of using LOC (lines of code) as a size-oriented metric?",
        "options": [
          "LOC is easily computed.",
          "LOC can be computed before a design is completed.",
          "LOC is a language-dependent measure.",
          "LOC is a language-independent measure."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 16,
        "topic": "Quản lý dự án",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Critical Path Method (CPM) tìm chuỗi hoạt động phụ thuộc có tổng thời lượng dài nhất để ước lượng thời gian tối thiểu của dự án. Nếu hoạt động trên đường găng trễ và không có độ dự trữ, ngày hoàn thành dự án có thể trễ.",
        "prompt": "____________ is a network diagramming technique used to predict total project duration.",
        "options": [
          "Critical path method",
          "A Gantt chart",
          "PERT",
          "Crashing"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "Đề dùng thuật ngữ Critical Path Method. PERT cũng dùng mạng hoạt động nhưng thường kết hợp các ước lượng thời lượng để phản ánh độ bất định."
      },
      {
        "number": 17,
        "topic": "Quản lý dự án",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Define Activities phân rã các gói công việc thành hoạt động để lập tiến độ. Kết quả gồm danh sách hoạt động, thuộc tính hoạt động và danh sách mốc. Sequence Activities dùng các hoạt động đó để xác định quan hệ trước sau.",
        "prompt": "Which of the following processes in Time Management that outputs includes an activity list, activity attributes, a milestone list, and project management plan updates?",
        "options": [
          "planning schedule management",
          "activity sequencing",
          "Estimating activity resources",
          "defining activities"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 18,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            1,
            2
          ],
          [
            1,
            3
          ]
        ],
        "explanation": "Quan sát và lắng nghe giúp người trình bày biết người nghe có theo kịp hay không. Cách trình bày thân thiện hoặc trang trọng có thể phù hợp tùy bối cảnh. Có hai cặp được chấp nhận khi mỗi cặp có lựa chọn quan sát và lắng nghe.",
        "prompt": "Which of the following guidelines should you follow to ensure successful communication? Please choose 2 answers.",
        "options": [
          "Just thank your listeners when they ask questions.",
          "Observe and listen to see if people are paying attention to the information you present.",
          "Presented in a dignified manner.",
          "Presented in a friendly manner."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "Các bộ đề tô khác nhau ở lựa chọn về cách trình bày. Câu này chấp nhận cả hai cách nếu đi kèm quan sát và lắng nghe."
      },
      {
        "number": 19,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Amazon S3 lưu dữ liệu theo đối tượng. Mỗi object nằm trong một bucket và được xác định trong bucket bằng một key. Ví dụ, ứng dụng có thể lưu ảnh người dùng vào S3 mà không cần gắn ổ đĩa riêng cho từng máy chủ.",
        "prompt": "What is Amazon S3?",
        "options": [
          "It is an object storage service that offers industry-leading scalability, data availability, security, and performance.",
          "It is a storage hard drive provided by AWS.",
          "It is an object storage service that does not allow for industry-leading scalability, data availability, security, and performance.",
          "It is a storage hard drive that offers industry-leading scalability, data availability, security, and performance."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 20,
        "topic": "Mạng & Web",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "GET dùng để lấy dữ liệu và được định nghĩa là phương thức an toàn. POST thường dùng để gửi dữ liệu cho server xử lý, ví dụ tạo một bản ghi hoặc gửi biểu mẫu. Một API có thể dùng PUT hoặc PATCH cho những kiểu cập nhật phù hợp.",
        "prompt": "In general, you should use the Post method instead of the Get method when",
        "options": [
          "When you're transferring 4 KB or less of data",
          "The request writes data to the server",
          "You want users to be able to include parameters in their bookmarks",
          "The request reads data from the server"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 21,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Theo cách phân loại trong giáo trình Pressman, QFD có normal (được nêu trực tiếp), expected (được ngầm kỳ vọng) và exciting (tạo bất ngờ tích cực). Mandatory không phải một tên nhóm riêng trong cách phân loại này.",
        "reference": {
          "label": "Giáo trình Pressman, mục Quality Function Deployment",
          "url": "https://mlsu.ac.in/econtents/16_EBOOK-7th_ed_software_engineering_a_practitioners_approach_by_roger_s._pressman_.pdf#page=160"
        },
        "prompt": "Which of the following is not one of the requirement classifications used in Quality Function Deployment (QFD)?",
        "options": [
          "expected",
          "exciting",
          "mandatory",
          "normal"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "File tô B. Phần giải thích dùng phân loại QFD trong giáo trình Pressman."
      },
      {
        "number": 22,
        "topic": "Java & OOP",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Nếu x > 0, nhánh ngoài trả 1. Nếu x không dương, biểu thức trong trả 0 khi x bằng 0, còn lại trả -1. Vì vậy cả ba phát biểu về dấu của x đều đúng.",
        "prompt": "If x is an integer, the expression (x > 0) ? 1 : ((x == 0) ? 0 : -1)",
        "options": [
          "Has the value 1 if x is greater than 0",
          "Has the value 0 if x is equal to 0",
          "All of the above",
          "Has the value -1 if x is less than 0"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 23,
        "topic": "Java & OOP",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Đóng gói gom dữ liệu và hành vi vào cùng một đối tượng. Chẳng hạn, số dư có thể là trường private và chỉ thay đổi qua deposit() hoặc withdraw() để đối tượng kiểm soát dữ liệu hợp lệ.",
        "prompt": "Data encapsulation means",
        "options": [
          "Putting all the data inside the program code",
          "Archiving data to a file so it can later be read back in",
          "Storing an object's data in its instance variables with access through its methods",
          "Putting some information in a time capsule and burying it in your backyard"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "Bản PDF tô màu cả các phương án nhiễu. Câu này được chấm theo định nghĩa đóng gói trong OOP."
      },
      {
        "number": 24,
        "topic": "Mạng & Web",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Thuộc tính style đặt CSS trực tiếp lên một phần tử. Ví dụ, <p style=\"color: red\"> áp dụng màu đỏ cho đoạn văn đó. class và id thường dùng để liên kết phần tử với bộ chọn CSS.",
        "prompt": "Which HTML attribute is used to define inline styles?",
        "options": [
          "class",
          "styles",
          "id",
          "style"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 25,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Hãy nghe hết góp ý và hỏi ví dụ cụ thể để xác định điểm có thể cải thiện. Bạn có thể xem xét phần góp ý hợp lý trước khi quyết định cách phản hồi hoặc điều chỉnh.",
        "prompt": "When everyone criticizes you, what is your reaction?",
        "options": [
          "All are correct",
          "Feeling very angry, because you hate being looked down on the most",
          "Unmoved, you know what's right, no one can change your mind",
          "The expression on your face is very happy because, thanks to them, you know what your flaws are"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "File tô A. Nếu mục tiêu là phản hồi mang tính xây dựng, D là lựa chọn phù hợp nhất trong các phương án."
      },
      {
        "number": 26,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Hướng người về phía người nói, nhìn phù hợp và gật đầu đúng lúc cho thấy bạn đang theo dõi. Đây là ví dụ về lắng nghe chủ động. Điều chỉnh giao tiếp bằng mắt theo bối cảnh và sự thoải mái của hai bên.",
        "prompt": "In your opinion, what is the sitting position that shows you are a professional listener?",
        "options": [
          "Eyes looking straight, hands on the table",
          "Eyes looking straight, body leaning forward",
          "Eyes looking straight, back against the chair, legs crossed",
          "Eyes looking straight, body facing forward, hands resting on the table, head nodding according to the story"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "Theo đáp án tình huống trong tài liệu. Các dấu hiệu lắng nghe có thể thay đổi tùy bối cảnh."
      },
      {
        "number": 27,
        "topic": "Java & OOP",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Biến cục bộ j được khai báo nhưng chưa gán giá trị. Biểu thức i + j đọc j trước khi nó được khởi tạo, khiến Java báo lỗi biên dịch. Có thể sửa bằng cách gán j trước khi tính tổng.",
        "prompt": "What is wrong with this code?",
        "options": [
          "You can't declare and initialize a variable in the same line of code",
          "The value of j is not initialized",
          "Nothing is wrong",
          "You can't initialize the variable i to 100"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "code": "int i, j, sum;\ni= 100;\nsum = i + j;"
      },
      {
        "number": 28,
        "topic": "Mạng & Web",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "TCP cung cấp luồng byte tin cậy theo thứ tự hoặc báo lỗi kết nối. UDP gửi datagram riêng lẻ, nên gói có thể mất, lặp hoặc đến sai thứ tự. UDP có trường checksum để phát hiện lỗi. IPv4 cho phép bỏ kiểm tra checksum UDP trong một số trường hợp.",
        "reference": {
          "label": "Chuẩn TCP của IETF",
          "url": "https://www.rfc-editor.org/rfc/rfc9293.html#section-2.2"
        },
        "prompt": "Socket Programming: What are the major differences between UDP and TCP protocols?",
        "options": [
          "TCP is best for speed-demanding applications; UDP is best for applications that require reliability.",
          "TCP ensures that data arrives exactly as it was sent; UDP does not guarantee data transfer, and packets may be lost.",
          "TCP is faster than UDP, because TCP has good control over error checking of data streams, tracking data packets.",
          "UDP is faster than TCP because UDP does not provide error checking and does not control the flow of data."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 29,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            2
          ]
        ],
        "explanation": "Độ phức tạp chu trình đo số đường thực thi độc lập tuyến tính qua đồ thị luồng điều khiển. Ví dụ, hàm có một câu if đơn giản có hai đường cơ sở, ứng với điều kiện đúng và sai.",
        "prompt": "The cyclomatic complexity metric provides the designer with information regarding the number of",
        "options": [
          "statements in the program",
          "errors in the program",
          "Independent logic paths in the program",
          "cycles in the program"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 30,
        "topic": "Java & OOP",
        "answers": [],
        "explanation": "File đánh dấu b. 18. Đoạn vòng lặp không xuất hiện trong PDF. Câu cùng dạng ở bộ 2 minh họa cách cộng 0 + 3 + 6 + 9.",
        "prompt": "What is the value of the sum after executing this loop?",
        "options": [
          "17",
          "18",
          "20",
          "9"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "ungradedReason": "File có các phương án nhưng thiếu đoạn vòng lặp được hỏi."
      },
      {
        "number": 31,
        "topic": "Lập trình di động",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "React Native, Flutter và NativeScript đều hỗ trợ phát triển ứng dụng di động đa nền tảng. Chúng có cơ chế render và tích hợp nền tảng riêng, nên không nên dùng “hybrid” để mặc định cả ba chạy UI qua WebView.",
        "prompt": "Which framework to use to develop a Hybrid App?",
        "options": [
          "React Native",
          "All of above",
          "NativeScript",
          "Flutter"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "File tô Flutter. Nếu hiểu “Hybrid App” theo nghĩa rộng của câu, cả ba lựa chọn đều hỗ trợ ứng dụng di động đa nền tảng."
      },
      {
        "number": 32,
        "topic": "Java & OOP",
        "answers": [],
        "explanation": "Cú pháp for cần ba phần phân cách bằng hai dấu chấm phẩy. Đoạn này có thêm dấu chấm phẩy và tách toán tử += thành + =, nên không biên dịch. Nếu viết lại vòng lặp với i = 0, bước tăng 3 và điều kiện i < 10, tổng dự kiến là 18.",
        "prompt": "What is the value of the sum after executing this loop?",
        "options": [],
        "optionLabels": [],
        "sourceAnswer": "Answer: 20",
        "code": "for( int i = 0 ; sum = 0; i < 10 ; i + = 3 )\nsum + = i;",
        "ungradedReason": "File chỉ ghi đáp án 20 và đoạn mã có lỗi cú pháp."
      },
      {
        "number": 33,
        "topic": "Mạng & Web",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Socket là một đầu mút giao tiếp trên mạng. Ví dụ, khi một client kết nối TCP tới server, mỗi đầu giữ một socket để gửi và nhận dữ liệu.",
        "prompt": "What is a socket?",
        "options": [
          "A socket is one endpoint of a two-way communication link between two programs running on the network.",
          "A socket is a client program that runs on a computer on the Internet.",
          "A socket is a server program that runs on a computer on the Internet.",
          "Socket provides a number of services for clients to connect to and use."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 34,
        "topic": "Java & OOP",
        "answers": [],
        "explanation": "Kế thừa, trừu tượng hóa, đa hình và đóng gói đều thường được trình bày là bốn trụ cột OOP. Vì vậy câu này không có phương án cần loại trong bốn lựa chọn.",
        "prompt": "Choose the 1 item below that is not typically listed as a major component of object-oriented languages:",
        "options": [
          "Inheritance",
          "Abstraction",
          "Polymorphism",
          "Encapsulation"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "ungradedReason": "Cả bốn phương án trong file đều là khái niệm cốt lõi của OOP."
      },
      {
        "number": 35,
        "topic": "Kỹ năng giao tiếp",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Văn bản giúp trình bày ý tưởng phức tạp theo cấu trúc để người đọc có thể đọc lại và đối chiếu. Trao đổi trực tiếp phù hợp hơn nếu cần phản hồi nhanh hoặc hỏi đáp liên tục.",
        "prompt": "When is written communication more appropriate than face-to-face communication?",
        "options": [
          "When you want to avoid talking to someone.",
          "When you want to ask a lot of questions.",
          "When you want to quickly get a reply on a problem.",
          "When you want to present a complex idea."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 36,
        "topic": "Java & OOP",
        "answers": [],
        "explanation": "ArrayList đánh chỉ số từ 0. Danh sách có hai phần tử nên chỉ số hợp lệ là 0 và 1. arr.size() trả 2, do đó arr.get(2) ném IndexOutOfBoundsException khi chạy.",
        "prompt": "What will the following code print when compiled and run?",
        "options": [],
        "optionLabels": [],
        "sourceAnswer": "Answer: It will throw an IndexOutOfBoundsException at run time.",
        "code": "import java.util.ArrayList;\npublic class Main {\npublic static void main (String[] args) throws Exception {\nArrayList<String> arr = new ArrayList<>();\narr.add(\"aaa\");\narr.add (\"bbb\");\nSystem.out.println (arr.get(arr.size()));\n}\n}",
        "ungradedReason": "File chỉ ghi lời đáp cho đoạn mã."
      },
      {
        "number": 37,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "EC2 cung cấp môi trường tính toán ảo gọi là instance. Bạn chọn hệ điều hành, cấu hình máy và các tài nguyên lưu trữ phù hợp cho từng instance.",
        "prompt": "Amazon EC2 provides the following features:",
        "options": [
          "Virtual computing environments, known as instances",
          "Provide only one type of operating system for the server",
          "Provide only one type of database management system for the server",
          "Provide only one physical hard drive per instance"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 38,
        "topic": "Quản lý dự án",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Responsibility Assignment Matrix ánh xạ công việc trong WBS với người hoặc vai trò chịu trách nhiệm. Ví dụ, bảng RACI phân biệt người thực hiện, người chịu trách nhiệm cuối cùng, người được tham vấn và người được thông báo.",
        "prompt": "A  ____________ maps the work of a project, as described in the WBS, to the people responsible for performing the work.",
        "options": [
          "Responsibility assignment matrix",
          "Resource histogram",
          "Work definition and assignment process",
          "Project organizational chart"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 39,
        "topic": "Lập trình di động",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Phát triển đa nền tảng hướng tới chạy ứng dụng trên nhiều hệ điều hành, ví dụ Android và iOS, với một phần mã dùng chung. Hybrid và các hướng dùng UI native hoặc tự vẽ là các cách triển khai khác nhau.",
        "prompt": "What does Cross-platform mobile development mean?",
        "options": [
          "Hybrid mobile app development",
          "The creation of software applications that are compatible with multiple mobile operating systems",
          "Progressive web apps",
          "Rapid mobile app development"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 40,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Theo cách nhóm của đề, ba kênh là giao diện web AWS Management Console, lệnh AWS CLI và mã dùng AWS SDK. AWS còn mô tả các giao diện như API và Tools for PowerShell, nên tổng số phụ thuộc cách phân nhóm.",
        "reference": {
          "label": "Tài liệu của Amazon EC2",
          "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html"
        },
        "prompt": "How many ways to access Amazon EC2?",
        "options": [
          "2",
          "3",
          "4",
          "1"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 41,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            1
          ]
        ],
        "explanation": "Lớp triển khai một interface biểu diễn quan hệ Realization trong UML, thường vẽ nét đứt với đầu tam giác rỗng hướng về interface. Generalization dùng cho quan hệ kế thừa giữa các kiểu cùng loại.",
        "prompt": "What kind of relationship should be used to model the connection between an interface and a class?",
        "options": [
          "Association",
          "Realization",
          "Generalization",
          "Dependency"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 42,
        "topic": "Java & OOP",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Task biểu diễn công việc cần làm, ví dụ một Runnable. Thread thực thi công việc. Một luồng trong thread pool có thể chạy nhiều task lần lượt, vì mỗi lần nó thực thi một tác vụ.",
        "prompt": "What is the difference between a thread and a Task?",
        "options": [
          "A thread is the flow of execution, from beginning to end, of a task. A task is an object that represents some work that needs to be done.",
          "In a program, there must be at least one task, but there may be no threads (in the classical programming model).",
          "At a time, a thread can execute many tasks.",
          "A thread is not allowed to access the shared data of other threads in the same process."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 43,
        "topic": "Công nghệ phần mềm",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Agile tổ chức công việc theo các vòng ngắn và sớm giao phần chức năng có thể dùng. Nhóm lấy phản hồi rồi điều chỉnh các phần tăng thêm, phù hợp khi yêu cầu có thể thay đổi.",
        "prompt": "It's likely that the process model of preference for most software teams as we move into the 21st century, will be",
        "options": [
          "Spiral models",
          "Formal models",
          "Linear sequential models",
          "Agile, incremental models"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 44,
        "topic": "Mạng & Web",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "Một server có thể xử lý kết nối của nhiều client. Mỗi kết nối một luồng là cách triển khai trong ví dụ của đề. Server cũng có thể dùng thread pool hoặc I/O bất đồng bộ để xử lý nhiều kết nối.",
        "prompt": "What conditions does the Client-Server model satisfy?",
        "options": [
          "A server can serve multiple clients. The connection to each client is handled by one thread.",
          "A server only serves the request of a client.",
          "A client can serve multiple Servers. The connection to each server is handled by one thread.",
          "A client only serves the request of a server."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 45,
        "topic": "Quản lý dự án",
        "answers": [
          [
            0
          ]
        ],
        "explanation": "SPI = EV/PV = 1,10. Giá trị công việc đã làm cao hơn kế hoạch nên dự án đi trước tiến độ. CPI = EV/AC = 0,95. Chi phí thực tế lớn hơn giá trị đạt được nên dự án vượt ngân sách cho phần việc đã làm.",
        "reference": {
          "label": "Cách đọc SPI và CPI của PMI",
          "url": "https://www.pmi.org/learning/library/project-management-middle-five-stages-6969"
        },
        "prompt": "If a project is halfway completed, its schedule performance index is 110 percent, and its cost performance index is 95 percent, how is it progressing?",
        "options": [
          "It is ahead of schedule and over budget.",
          "It is behind schedule and under budget.",
          "It is behind schedule and over budget",
          "It is ahead of schedule and under budget."
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ],
        "note": "File tô D. Khi tính theo SPI và CPI, phương án A mới khớp."
      },
      {
        "number": 46,
        "topic": "Điện toán đám mây",
        "answers": [
          [
            3
          ]
        ],
        "explanation": "Amazon Relational Database Service (Amazon RDS) là dịch vụ cơ sở dữ liệu quan hệ được quản lý của AWS. Dịch vụ hỗ trợ các việc vận hành như sao lưu và bảo trì cho các hệ quản trị được hỗ trợ.",
        "prompt": "RDS is a service provided by…",
        "options": [
          "IBM",
          "Google",
          "Microsoft",
          "AWS"
        ],
        "optionLabels": [
          "a.",
          "b.",
          "c.",
          "d."
        ]
      },
      {
        "number": 47,
        "topic": "Java & OOP",
        "answers": [],
        "explanation": "Trong đoạn mã hiển thị, System.out.print(\"super \") nằm ngoài lớp, còn lệnh in “one” nằm trực tiếp trong thân lớp, ngoài khối hoặc phương thức. Java báo lỗi biên dịch. Nếu cả hai lệnh được đưa vào đúng khối static, phiên bản hợp lệ sẽ in “super two”.",
        "prompt": "",
        "options": [],
        "optionLabels": [],
        "sourceAnswer": "Answer: None of the above",
        "code": "class BaseClass{ static { } }\nSystem.out.print (\"super \");\nclass Class1 {\nstatic { }\nSystem.out.print (\"one \");\n}\nclass Class2 extends BaseClass {\nstatic { System.out.print (\"two \"); }\n}\npublic class Main{\npublic static void main (String[] args) {\nClass1 cls1 = null;\nClass2 cls2 = new Class2 ();\n}\n}",
        "ungradedReason": "File chỉ ghi lời đáp “None of the above”."
      }
    ]
  }
];
