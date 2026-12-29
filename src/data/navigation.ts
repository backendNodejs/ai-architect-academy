import type { Entry } from './firstLaunch';
import curriculum from './curriculum.json';
export const navigation = curriculum[0].units[1];
export const home = '/home/student';
export const academy = home + '/academy';
type NavEntry = Omit<Entry, 'fail'> & { start: string };
export const navigationLessons: NavEntry[] = [
  {
    title: 'Root and home directories',
    start: '/',
    goal: [
      'Различайте корень файловой системы и свой домашний каталог.',
      'Tell the filesystem root and your home directory apart.',
    ],
    theory: [
      [
        'Представьте папку с учебными проектами. Внутри неё могут быть папки для данных и моделей. Такое вложение образует дерево. В Linux оно начинается в корневом каталоге. Адрес корня записывают одним символом /.',
        'Imagine a folder of study projects with separate folders inside for data and models. Nested folders form a tree. In Linux the tree starts at the root directory. Its address is a single slash, /.',
      ],
      [
        'В пути /home/student первая косая черта указывает на корень. Затем идут два имени. Папка home находится в корне, а student лежит внутри home. Путь описывает, как дойти до объекта.',
        'In /home/student the first slash indicates the root. Two names follow. The home folder is inside the root, and student is inside home. A path describes how to reach an item.',
      ],
      [
        'Домашний каталог — личная папка пользователя. В нашем тренажёре это /home/student. В Bash знак ~ в начале пути обычно заменяется адресом вашей домашней папки. В Codespaces терминал может открыться в проекте внутри /workspaces, хотя домашняя папка находится в другом месте.',
        'Your home directory is your personal folder. In our simulator it is /home/student. At the start of a path, Bash usually expands ~ to your home directory. In Codespaces the terminal may open in a project under /workspaces even though your home is elsewhere.',
      ],
    ],
    example: 'ls /',
    result: 'etc  home  usr',
    read: [
      'Команда ls показывает содержимое папки. Здесь она заглядывает в корень учебной системы. В настоящем Linux имён обычно больше. Чтобы переместиться в каталог, введите cd и его адрес.',
      'The ls command lists the contents of a directory. Here it looks inside the simulated root. Real Linux systems usually list more names. To move into a directory, type cd followed by its address.',
    ],
    task: [
      'Начните в корне. Сначала посмотрите его содержимое, затем перейдите домой с помощью cd ~ или cd без аргументов. В строке над вводом следите за текущим адресом.',
      'Start at the root. List its contents, then go home with cd ~ or cd without arguments. Watch the current path above the input.',
    ],
    command: 'ls /\ncd ~',
    hint: [
      'Вводите по одной строке. Нажмите Enter после каждой. Знак ~ можно заменить полным адресом домашнего каталога.',
      'Run one line at a time and press Enter after each. You can replace ~ with the full path to your home.',
    ],
    question: [
      'В какой папке вы окажетесь после cd ~ в тренажёре?',
      'Where does cd ~ take you in the simulator?',
    ],
    options: [
      ['/', '/'],
      ['/home', '/home'],
      ['/home/student', '/home/student'],
    ],
    correct: 2,
    why: [
      'Символ ~ обозначает домашний каталог текущего пользователя. Папка /home — его родитель в этом примере.',
      'The tilde points to the current user’s home. In this example /home is its parent.',
    ],
    source: [
      'William Shotts · Navigation',
      'https://linuxcommand.org/lc3_lts0020.php',
      'The first directory in the file system is called the root directory.',
      'Первый каталог файловой системы называется корневым.',
    ],
  },
  {
    title: 'Where am I? Using pwd',
    start: academy,
    goal: [
      'Определите, откуда оболочка будет искать файл по его короткому имени.',
      'Find the directory the shell will use for a simple relative filename.',
    ],
    theory: [
      [
        'Каждый сеанс оболочки помнит рабочий каталог. Будем называть его текущей папкой. Когда вы передаёте программе имя файла без полного адреса, оно обычно отсчитывается от этой папки.',
        'Each shell session keeps track of its working directory. We call it the current folder. When a program receives a filename without a full path, it is usually resolved from that folder.',
      ],
      [
        'В папках data и models могут лежать разные файлы с одним именем report.txt. Чтобы понять, какой файл вы собираетесь открыть, сначала узнайте текущий адрес. Команда pwd означает print working directory. Она выводит путь и оставляет вас на месте.',
        'The data and models folders can each hold a different report.txt. To work out which file you are about to open, first check your location. The command pwd means print working directory. It prints a path without moving you.',
      ],
      [
        'Откройте второй терминал в VS Code и выполните pwd в обоих окнах. Даже если ответы совпали, у каждого сеанса своя текущая папка. В тренажёре каждое задание тоже начинается с заданного адреса.',
        'Open a second terminal in VS Code and run pwd in both. Even if the answers match, each session has its own current folder. Each simulator exercise also has its own starting point.',
      ],
    ],
    example: 'pwd',
    result: '/home/student/academy/data',
    read: [
      'В примере текущая папка — data. Полный адрес файла report.txt здесь будет /home/student/academy/data/report.txt. В задании начальная папка другая.',
      'Here data is the current folder. The full path to report.txt would be /home/student/academy/data/report.txt. The exercise starts elsewhere.',
    ],
    task: [
      'Запросите текущий путь. Назовите последнее имя в полученной строке.',
      'Print the current path. Identify the last name in the output.',
    ],
    command: 'pwd',
    hint: ['Нужна команда из трёх букв без аргументов.', 'Use the three-letter command without arguments.'],
    question: [
      'Что обозначает последнее имя в выводе /home/student/academy?',
      'What does the last name in /home/student/academy indicate?',
    ],
    options: [
      ['Текущую папку academy', 'The current folder academy'],
      ['Имя пользователя academy', 'A user named academy'],
      ['Имя файла', 'A filename'],
    ],
    correct: 0,
    why: [
      'pwd сообщает путь к каталогу, в котором вы работаете. Имя пользователя можно проверить отдельно командой whoami.',
      'pwd prints the path of your working directory. Use whoami to check your username separately.',
    ],
    source: [
      'Linux manual · pwd(1)',
      'https://man7.org/linux/man-pages/man1/pwd.1.html',
      'Print the full filename of the current working directory.',
      'Вывести полный путь к текущему рабочему каталогу.',
    ],
  },
  {
    title: 'Listing files with ls',
    start: academy,
    goal: [
      'Проверьте содержимое папки и найдите скрытый файл, оставаясь на месте.',
      'Inspect a folder and find a hidden file without moving.',
    ],
    theory: [
      [
        'Без аргументов ls показывает имена в текущем каталоге. Если после команды указать путь к папке, вы увидите её содержимое. После просмотра текущая папка останется прежней.',
        'With no arguments, ls lists names in the current directory. Give it a directory path to see what is inside that directory. Your current folder stays the same.',
      ],
      [
        'Имена, начинающиеся с точки, обычно пропускаются. Например, .env.example может содержать образец настроек проекта. Опция -a показывает и такие имена. Скрытое имя само по себе не защищает содержимое файла.',
        'Names beginning with a dot are normally omitted. For instance, .env.example might hold sample project settings. The -a option includes these names. A hidden name does not protect the file contents.',
      ],
      [
        'При ls -a вы также увидите две специальные записи. Одна точка означает текущую папку, две точки — её родителя. Обычная и расширенная выдача могут быть разной длины даже в пустом каталоге.',
        'The output of ls -a also includes two special entries. One dot refers to the current folder and two dots to its parent. The two listings can differ even in an empty directory.',
      ],
    ],
    example: 'ls data',
    result: 'report.txt  train.csv',
    read: [
      'Из папки academy мы посмотрели внутрь data. Для ответа на вопрос о текущем адресе по-прежнему потребуется pwd. Порядок имён и число колонок зависят от настроек.',
      'From academy we looked inside data. To check your current location, use pwd. Name order and the number of columns depend on your settings.',
    ],
    task: [
      'В папке academy выполните обычный просмотр, затем включите показ скрытых имён. Найдите дополнительный файл.',
      'In academy, list the directory normally, then include hidden names. Find the extra file.',
    ],
    command: 'ls\nls -a',
    hint: [
      'Сначала введите ls без параметров. Во второй команде добавьте через пробел опцию -a.',
      'First run ls alone. In the second command, add a space and the option -a.',
    ],
    question: [
      'Какая запись обозначала скрытый файл в academy?',
      'Which entry was a hidden file in academy?',
    ],
    options: [
      ['..', '..'],
      ['.env.example', '.env.example'],
      ['data', 'data'],
    ],
    correct: 1,
    why: [
      'Точка перед именем скрывает его при обычном просмотре. Самостоятельная запись .. обозначает родительский каталог.',
      'A leading dot hides the name in a normal listing. The entry .. by itself denotes the parent directory.',
    ],
    source: [
      'Linux manual · ls(1)',
      'https://man7.org/linux/man-pages/man1/ls.1.html',
      'do not ignore entries starting with .',
      'Не пропускать имена, которые начинаются с точки.',
    ],
  },
  {
    title: 'Moving around with cd',
    start: academy,
    goal: [
      'Войдите в папку, поднимитесь на уровень выше и проверьте каждый переход.',
      'Enter a directory, go up one level and verify each move.',
    ],
    theory: [
      [
        'Команда cd меняет текущий каталог оболочки. Когда вы находитесь в academy, команда cd data просит найти внутри неё папку data и сделать её текущей.',
        'The cd command changes the shell’s current directory. From academy, cd data asks the shell to locate data inside it and make that folder current.',
      ],
      [
        'После успешного перехода cd обычно молчит. Подтвердите результат через pwd. Если Bash сообщает No such file or directory, проверьте адрес и регистр букв через ls. После неудачного перехода вы останетесь на прежнем месте.',
        'A successful cd is usually silent. Confirm it with pwd. If Bash reports No such file or directory, use ls to check spelling and letter case. A failed move leaves you where you were.',
      ],
      [
        'У каждого каталога есть обозначение родителя — две точки. В команде cd .. между словом cd и точками нужен пробел. Написание cd.. без пробела заставит оболочку искать команду с таким именем.',
        'Two dots refer to the parent directory. In cd .. leave a space between cd and the dots. Without the space, the shell looks for a command named cd.. instead.',
      ],
    ],
    example: 'cd models\npwd\ncd ..\npwd',
    result: academy + '/models\n' + academy,
    read: [
      'Четыре команды дали две строки вывода. Обе напечатала pwd. Сравните последнюю часть каждого пути.',
      'Four commands produced two lines of output, both from pwd. Compare the last part of each path.',
    ],
    task: [
      'Войдите в data, проверьте путь, вернитесь через .. и снова проверьте путь.',
      'Enter data, verify the path, return using .. and verify again.',
    ],
    command: 'cd data\npwd\ncd ..\npwd',
    hint: [
      'Замените models в примере на data. Если ушли в другую папку, начните упражнение заново.',
      'Replace models with data in the example. Reset the exercise if you moved somewhere else.',
    ],
    question: [
      'Вы в academy. Команда cd Data завершилась ошибкой. Что покажет pwd?',
      'You are in academy. The command cd Data failed. What will pwd show?',
    ],
    options: [
      [academy + '/data', academy + '/data'],
      [home, home],
      [academy, academy],
    ],
    correct: 2,
    why: [
      'Переход не удался. В учебной системе data и Data — разные имена.',
      'The move failed. In this lab, data and Data are distinct names.',
    ],
    source: [
      'Ubuntu · The Linux command line for beginners',
      'https://ubuntu.com/tutorials/command-line-for-beginners',
      'You can change the working directory using the cd command, an abbreviation for ‘change directory’.',
      'Рабочий каталог можно сменить командой cd, сокращением от change directory.',
    ],
  },
  {
    title: 'Absolute and relative paths',
    start: academy + '/data',
    goal: [
      'Дойдите из data в соседнюю папку models двумя путями.',
      'Reach the neighboring models directory from data in two ways.',
    ],
    theory: [
      [
        'Абсолютный путь начинается с /. Он указывает маршрут от корня. Например, cd /home/student/academy/models находит одну и ту же папку из любого места учебной системы.',
        'An absolute path begins with /. It describes a route from the root. For example, cd /home/student/academy/models reaches the same directory from anywhere in the lab.',
      ],
      [
        'Относительный путь начинается от текущей папки. Если вы в data, запись ../models сначала ведёт к родителю academy, затем в его дочернюю папку models. Запись models без двух точек заставила бы искать папку внутри data.',
        'A relative path starts at the current folder. From data, ../models first goes up to academy and then down into models. The path models alone would look for a folder inside data.',
      ],
      [
        'Подумайте о проекте, который скопируют с вашего компьютера на сервер. У коллеги другой домашний каталог, а расположение папок внутри проекта совпадает. Относительные пути будут работать, если команды запускают из одной и той же папки проекта.',
        'Imagine a project copied from your computer to a server. A colleague has a different home directory but the same project layout. Relative paths work when both of you start commands from the same directory within the project.',
      ],
    ],
    example: 'cd ..\npwd',
    result: academy,
    read: [
      'Пример начинается в data. В упражнении пройдите через родительскую папку одной командой.',
      'The example starts in data. In the exercise traverse the parent in a single command.',
    ],
    task: [
      'Из data перейдите в models относительным путём. Вернитесь в data. Теперь войдите в models по полному адресу и проверьте его через pwd.',
      'From data, enter models via a relative path. Return to data. Now enter models via its full path and check it with pwd.',
    ],
    command: 'cd ../models\ncd ../data\ncd /home/student/academy/models\npwd',
    hint: [
      'Обе папки находятся внутри academy. Переход к соседу начинается с ../, а полный путь — с /.',
      'Both directories are in academy. A path to a sibling starts with ../ and an absolute path starts with /.',
    ],
    question: [
      'В какой папке нужно находиться, чтобы cd data привела в /home/student/academy/data?',
      'Where should you start so cd data takes you to /home/student/academy/data?',
    ],
    options: [
      [academy, academy],
      ['/', '/'],
      [academy + '/models', academy + '/models'],
    ],
    correct: 0,
    why: [
      'Без начального / поиск начинается в текущей папке. Из models подошёл бы путь ../data.',
      'Without a leading slash the search starts in the current folder. From models you could use ../data.',
    ],
    source: [
      'Linux manual · path_resolution(7)',
      'https://man7.org/linux/man-pages/man7/path_resolution.7.html',
      "Pathnames starting with a '/' character are called absolute pathnames.",
      'Пути, начинающиеся с символа /, называются абсолютными.',
    ],
  },
  {
    title: 'Spaces and quotes',
    start: academy,
    goal: [
      'Передайте имя из двух слов как один аргумент и разберите сообщение об ошибке.',
      'Pass a two-word name as one argument and interpret an error message.',
    ],
    theory: [
      [
        'В academy есть папка My Notes. Имя одно, но в строке cd My Notes без кавычек Bash видит два аргумента. Команда cd ожидает один адрес и отвечает too many arguments — слишком много аргументов.',
        'The directory My Notes in academy has a single name. In cd My Notes, Bash reads two arguments because the name is unquoted. The cd command expects one path and reports too many arguments.',
      ],
      [
        'Заключите всё имя в прямые двойные или одинарные кавычки. При разборе команды оболочка убирает сами кавычки и сохраняет пробел внутри имени. Кавычки не становятся частью имени папки.',
        'Surround the entire name with straight double or single quotes. The shell removes the quotes while keeping the space inside the name. The quotes do not become part of the folder name.',
      ],
      [
        'Можно поставить обратную косую черту непосредственно перед пробелом. Тогда пробел станет частью слова. В терминале используйте прямые кавычки с клавиатуры. Типографские «ёлочки» Bash воспринимает как обычные символы.',
        'A backslash immediately before the space also makes it part of the word. Use straight keyboard quotes in the terminal. Bash treats typographic quotation marks as ordinary characters.',
      ],
    ],
    example: 'ls "My Notes"',
    result: 'plan.txt',
    read: [
      'ls получила один адрес и показала файл внутри каталога. Попробуйте также запись ls My\\ Notes.',
      'ls received one path and listed the file inside the folder. You can also try ls My\\ Notes.',
    ],
    task: [
      'Войдите в папку My Notes и выведите текущий путь. Для первой попытки можете намеренно опустить кавычки и прочитать ошибку.',
      'Enter My Notes and print the working path. You can omit the quotes on the first attempt to see the error.',
    ],
    command: 'cd "My Notes"\npwd',
    hint: [
      'Возьмите в кавычки только имя папки. После перехода проверьте адрес через pwd.',
      'Quote only the folder name. Check your location with pwd after moving.',
    ],
    question: [
      'Сколько аргументов получает cd при вводе cd "My Notes"?',
      'How many arguments does cd receive in cd "My Notes"?',
    ],
    options: [
      ['Два', 'Two'],
      ['Один', 'One'],
      ['Ни одного', 'None'],
    ],
    correct: 1,
    why: [
      'Пробел в кавычках остаётся частью единственного аргумента My Notes.',
      'The quoted space remains part of the single argument My Notes.',
    ],
    source: [
      'MIT · The Missing Semester',
      'https://missing.csail.mit.edu/2020/course-shell/',
      'The shell parses the command by splitting it by whitespace',
      'При разборе команды оболочка разделяет её на слова по пробельным символам.',
    ],
  },
  {
    title: 'History and completion',
    start: academy,
    goal: [
      'Дополните имя каталога и повторите команду без повторного набора.',
      'Complete a directory name and repeat a command without retyping it.',
    ],
    theory: [
      [
        'В интерактивном Bash можно набрать часть имени и нажать Tab. Когда подходит одно имя, оболочка обычно дополняет его. После имени каталога может появиться /. Проверьте строку перед Enter.',
        'In interactive Bash, type part of a name and press Tab. If a single name fits, the shell usually completes it. A folder name can gain a trailing slash. Check the line before pressing Enter.',
      ],
      [
        'Если подходят несколько имён, допишите ещё букву. В обычной конфигурации Bash повторное нажатие Tab помогает увидеть варианты. В тренажёре есть отдельная кнопка для дополнения, чтобы клавиша Tab оставалась доступной для перехода между полями.',
        'If several names fit, add another letter. In a typical Bash configuration, pressing Tab again can list matches. The simulator has a dedicated completion button so the Tab key remains available for keyboard navigation.',
      ],
      [
        'Стрелка вверх возвращает предыдущую команду в строку ввода, стрелка вниз листает к более новым командам. Вызов из истории сам ничего не запускает. Перед повтором проверьте текущий каталог, особенно если путь относительный.',
        'Up recalls an earlier command into the input line and Down moves toward newer entries. Recalling a command does not run it. Before repeating it, check your directory, especially for relative paths.',
      ],
    ],
    example: 'ls models/',
    result: 'report.txt',
    read: [
      'Чтобы получить такую строку, наберите ls mo и дополните имя перед запуском. В истории сохраняется уже дополненная команда.',
      'To produce this line, type ls mo and complete the name before running it. History stores the completed command.',
    ],
    task: [
      'Наберите ls da, нажмите кнопку Tab и выполните получившуюся команду. Верните её стрелкой ↑ и снова выполните.',
      'Type ls da, use the Tab button and run the completed command. Recall it with ↑ and run it again.',
    ],
    command: 'ls da → Tab → Enter → ↑ → Enter',
    hint: [
      'Наберите только ls da. Используйте кнопки под строкой ввода. После каждого шага смотрите на содержимое строки.',
      'Type only ls da. Use the controls below the input and watch the line after each step.',
    ],
    question: [
      'Вы вызвали команду из истории и заметили неверный путь. Что можно сделать до Enter?',
      'You recalled a command and noticed the wrong path. What can you do before pressing Enter?',
    ],
    options: [
      ['Только закрыть терминал', 'Only close the terminal'],
      ['Ничего, команда уже выполнена', 'Nothing, it has already run'],
      ['Исправить строку', 'Edit the line'],
    ],
    correct: 2,
    why: [
      'История восстанавливает редактируемый текст. Выполнение начинается после подтверждения.',
      'History restores editable text. Execution starts when you confirm.',
    ],
    source: [
      'Bash manual · Readline',
      'https://man7.org/linux/man-pages/man1/bash.1.html',
      'Attempt to perform completion on the text before point.',
      'Попробовать дополнить текст перед курсором.',
    ],
  },
];
