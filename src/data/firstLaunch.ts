import type { Pair } from '../lib/course';
import curriculum from './curriculum.json';
export const unit = curriculum[0].units[0];
export type Entry = {
  title: string;
  goal: Pair;
  theory: Pair[];
  example: string;
  result: string;
  read: Pair;
  task: Pair;
  command: string;
  hint: Pair;
  fail: Pair;
  question: Pair;
  options: Pair[];
  correct: number;
  why: Pair;
  source: [string, string, string, string];
};
const man = 'https://man7.org/linux/man-pages/';
export const lessons: Entry[] = [
  {
    title: 'What an operating system does',
    goal: [
      'Объясните, кто выделяет память программе, и узнайте имя ядра учебной системы.',
      'Explain who allocates memory to a program and identify the kernel of your practice system.',
    ],
    theory: [
      [
        'Представьте компьютер с открытыми редактором и браузером. У них общий процессор и общая физическая память. Обе программы хотят работать одновременно. Операционная система (ОС) распределяет ресурсы и даёт программам общие правила работы с файлами и устройствами.',
        'Imagine an editor and a browser running on the same computer. They share the processor and physical memory. The operating system (OS) allocates these resources and gives programs common ways to work with files and devices.',
      ],
      [
        'Ядро — часть ОС, которая решает, какой процесс получит время процессора, и управляет памятью. Процессом называют запущенный экземпляр программы. Если вы дважды запустите одну программу, у неё могут появиться два независимых процесса.',
        'The kernel is the part of the OS that schedules processes and manages memory. A process is a running instance of a program. Starting a program twice can create two independent processes.',
      ],
      [
        'Когда вы открываете файл, редактор просит ОС прочитать его. Ядро проверяет доступ. Если чтение разрешено, редактор получает данные и показывает текст. Поэтому сообщение об отказе в доступе может появиться даже в исправном редакторе.',
        'When you open a file, the editor asks the OS to read it. The kernel checks access. If permitted, the editor receives the data and displays the text. A perfectly working editor can still report a permission error.',
      ],
    ],
    example: 'uname',
    result: 'Linux',
    read: [
      'Команда — текстовое указание выполнить действие. Здесь программа uname сообщает имя ядра. Ниже работает учебная модель. Её можно использовать до установки Linux. Наберите только команду и нажмите Enter.',
      'A command is a text instruction. Here the uname program reports the kernel name. The practice area below is a simulation you can use before installing Linux. Type only the command and press Enter.',
    ],
    task: [
      'Запросите имя ядра в явном виде. После uname поставьте пробел, дефис и строчную латинскую s. Сравните ответ с примером.',
      'Ask explicitly for the kernel name. After uname, add a space, a hyphen and a lowercase s. Compare the output with the example.',
    ],
    command: 'uname -s',
    hint: [
      'Оставьте пробел перед -s. Дефис и буква пишутся слитно.',
      'Leave a space before -s. Keep the hyphen and letter together.',
    ],
    fail: [
      'Linux — результат. Введите запрос к системе, начиная с uname.',
      'Linux is the output. Start the request with uname.',
    ],
    question: [
      'Браузер и редактор заняты вычислениями. Кто распределяет между ними время процессора?',
      'A browser and an editor are computing. Who allocates processor time between them?',
    ],
    options: [
      ['Редактор', 'The editor'],
      ['Ядро ОС', 'The OS kernel'],
      ['Команда uname', 'The uname command'],
    ],
    correct: 1,
    why: [
      'Планировщик ядра выбирает процесс для выполнения. uname только запрашивает сведения о системе.',
      'The kernel scheduler chooses a process to run. uname only requests system information.',
    ],
    source: [
      'Red Hat · What is Linux?',
      'https://www.redhat.com/en/topics/linux/what-is-linux',
      'The kernel manages the system’s resources and communicates with the hardware.',
      'Ядро управляет ресурсами системы и взаимодействует с оборудованием.',
    ],
  },
  {
    title: 'Linux and distributions',
    goal: [
      'Отличите ядро от дистрибутива и определите, какая система установлена в учебной среде.',
      'Distinguish a kernel from a distribution and identify the system installed in the lab.',
    ],
    theory: [
      [
        'В разговоре Linux часто называют всю систему. В выводе uname -s это имя ядра. Чтобы работать, нужны ещё программы, библиотеки и настройки. Готовый согласованный набор с механизмом установки и обновления программ называют дистрибутивом.',
        'People often use Linux to mean the whole system. In the output of uname -s it names the kernel. A working system also needs programs, libraries and settings. A coordinated collection with a way to install and update software is called a distribution.',
      ],
      [
        'Ubuntu и Fedora используют Linux, но предлагают разные наборы программ и средства обновления. По одному слову Linux нельзя выбрать инструкцию по установке пакета. Для этого сначала определите дистрибутив.',
        'Ubuntu and Fedora use Linux but provide different software and update tools. Seeing Linux alone is insufficient to choose package installation instructions. Identify the distribution first.',
      ],
      [
        'В большинстве современных дистрибутивов описание системы хранится в текстовом файле /etc/os-release. Это путь — адрес файла. Программа cat выводит содержимое указанного файла. В нём слева от знака равенства стоит имя поля, справа — значение.',
        'Most current distributions describe the system in a text file called /etc/os-release. This is a path, the address of a file. The cat program prints its contents. Each field name appears before the equals sign and its value after it.',
      ],
    ],
    example: 'cat /etc/os-release',
    result: 'NAME="Fedora Linux"\nID=fedora',
    read: [
      'В примере показаны две строки из файла. NAME удобно читать человеку, ID удобен для сравнения в программе. В упражнении другая система.',
      'The example shows two lines from the file. NAME is a readable label and ID is useful in programs. The exercise uses another system.',
    ],
    task: [
      'Прочитайте тот же файл в тренажёре. Найдите значение ID и сравните с примером.',
      'Read the same file in the simulator. Find ID and compare it with the example.',
    ],
    command: 'cat /etc/os-release',
    hint: [
      'Поставьте один пробел между cat и адресом файла. Первый символ пути — /.',
      'Separate cat and the path with a space. The path starts with /.',
    ],
    fail: [
      'Проверьте написание /etc/os-release. uname показывает ядро и не читает этот файл.',
      'Check the spelling of /etc/os-release. uname reports the kernel and does not read this file.',
    ],
    question: [
      'В файле указано ID=ubuntu, а uname -s вывела Linux. Как это объяснить?',
      'The file says ID=ubuntu and uname -s printed Linux. Why?',
    ],
    options: [
      ['В компьютере две ОС одновременно', 'Two operating systems must be running'],
      ['Команда устарела', 'The command is obsolete'],
      ['Ubuntu — дистрибутив с ядром Linux', 'Ubuntu is a distribution with a Linux kernel'],
    ],
    correct: 2,
    why: [
      'Ответы описывают разные уровни одной системы. В контейнере файл описывает его окружение, а ядро может быть общим с хостом.',
      'The results describe different layers. In a container the file describes the container environment while its kernel may be shared with the host.',
    ],
    source: [
      'Linux manual · os-release(5)',
      man + 'man5/os-release.5.html',
      'The /etc/os-release and /usr/lib/os-release files contain operating system identification data.',
      'Файлы /etc/os-release и /usr/lib/os-release содержат сведения, позволяющие определить операционную систему.',
    ],
  },
  {
    title: 'Terminal, shell and Bash',
    goal: [
      'Проследите путь от нажатия Enter до ответа на экране.',
      'Trace what happens between pressing Enter and seeing a response.',
    ],
    theory: [
      [
        'Терминал — окно для текстового диалога. Он передаёт нажатия клавиш программе и отображает полученный текст. Оболочка читает строку, разбирает её и организует выполнение команды. Bash — одна из таких оболочек. В том же окне можно запустить другую.',
        'A terminal is a window for text interaction. It forwards keystrokes to a program and displays text. A shell reads a line, interprets it and arranges for the command to run. Bash is one such shell. The same terminal can run another shell.',
      ],
      [
        'В строке echo hello первое слово указывает действие, второе передаёт текст. Bash может выполнить echo сам. Такие команды называют встроенными. Для uname оболочка обычно находит отдельную программу и запускает её.',
        'In echo hello the first word names the action and the second supplies text. Bash can execute echo itself. Such commands are called builtins. For uname the shell usually locates and starts a separate program.',
      ],
      [
        'Чтобы узнать, как Bash понимает имя, напишите type и это имя. Ответ shell builtin означает, что действие встроено в оболочку. Если видите адрес файла, оболочка нашла внешнюю программу.',
        'To see how Bash resolves a name, type the word type followed by that name. The words shell builtin indicate a built-in action. A file path means the shell found an external program.',
      ],
    ],
    example: 'type uname',
    result: 'uname is /usr/bin/uname',
    read: [
      'Адрес на вашей машине может отличаться. type проверяет имя и не запускает саму uname.',
      'The path may differ on your machine. type inspects the name without running uname.',
    ],
    task: [
      'Выясните, как Bash выполнит echo. Вместо имени uname передайте команде type имя echo.',
      'Find out how Bash will run echo. Give type the name echo instead of uname.',
    ],
    command: 'type echo',
    hint: [
      'Начните с type. Второе слово — имя проверяемой команды.',
      'Start with type. The second word is the command being inspected.',
    ],
    fail: [
      'echo type напечатает слово type. Порядок слов определяет действие.',
      'echo type prints the word type. Word order determines the action.',
    ],
    question: [
      'Какой компонент решает, что echo можно выполнить встроенными средствами?',
      'Which component decides that echo can run as a builtin?',
    ],
    options: [
      ['Bash', 'Bash'],
      ['Окно терминала', 'The terminal window'],
      ['Файл os-release', 'The os-release file'],
    ],
    correct: 0,
    why: [
      'Терминал отображает текст. Команду разбирает оболочка, в этом примере Bash.',
      'The terminal displays text. The shell, here Bash, interprets the command.',
    ],
    source: [
      'Linux manual · bash(1)',
      man + 'man1/bash.1.html',
      'Bash is a command language interpreter that executes commands read from the standard input, from a string, or from a file.',
      'Bash — интерпретатор командного языка. Он выполняет команды, прочитанные из стандартного ввода, строки или файла.',
    ],
  },
  {
    title: 'A browser workspace and VS Code',
    goal: [
      'Откройте настоящий терминал Linux и убедитесь, что в нём работает Bash.',
      'Open a real Linux terminal and verify that it runs Bash.',
    ],
    theory: [
      [
        'До сих пор вы работали в тренажёре с заранее заданными ответами. Сейчас один раз повторите действия в настоящей среде. VS Code — редактор с панелью терминала. В Codespaces редактор виден в браузере, а команды выполняются в удалённой среде Linux.',
        'So far you have used a simulator with preset responses. Now repeat the steps in a real environment. VS Code is an editor with a terminal panel. In Codespaces, you see the editor in your browser and run commands in a remote Linux environment.',
      ],
      [
        'Если у вас уже есть VS Code с Linux или WSL, откройте окно этого окружения. Иначе войдите в GitHub, откройте Codespaces по ссылке ниже и выберите Explore quick start templates → See all → Blank → Use this template. Проверьте доступную квоту до запуска. Можно пройти тренажёр и вернуться к реальной среде позже.',
        'If you already use VS Code in Linux or WSL, open that environment. Otherwise sign in to GitHub, open Codespaces below and choose Explore quick start templates → See all → Blank → Use this template. Check your quota first. You can finish the simulator and come back to this step later.',
      ],
      [
        'В VS Code выберите Terminal → New Terminal. Если видите PowerShell или другую оболочку, откройте меню рядом с плюсом на панели терминала и выберите Bash в среде Linux. Введите команду из примера. На экране появится версия Bash.',
        'Choose Terminal → New Terminal in VS Code. If you see PowerShell or another shell, use the menu next to the plus in the terminal panel to select Bash in Linux. Enter the example command to see your version of Bash.',
      ],
    ],
    example: 'echo "$BASH_VERSION"',
    result: '5.2.15(1)-release',
    read: [
      'BASH_VERSION — имя переменной, в которой Bash хранит свою версию. Знак $ внутри этой команды берёт значение переменной. Числа могут отличаться. Пустая строка — повод проверить профиль терминала.',
      'BASH_VERSION names a variable that stores the Bash version. Here the dollar sign retrieves its value. Version numbers can differ. If the line is blank, check the terminal profile.',
    ],
    task: [
      'Сначала проверьте версию в тренажёре. Затем в терминале VS Code выполните ту же команду и отдельно uname -s. Ожидайте непустую версию и Linux.',
      'Check the version in the simulator. Then repeat in VS Code and run uname -s separately. Look for a nonempty version and Linux.',
    ],
    command: 'echo "$BASH_VERSION"',
    hint: [
      'Здесь нужны прямые двойные кавычки. Знак $ перед именем переменной оставьте.',
      'Use straight double quotes. Keep the dollar sign before the variable name.',
    ],
    fail: [
      'Одинарные кавычки выведут текст буквально. Проверьте регистр и знак подчёркивания.',
      'Single quotes print the text literally. Check capitalization and the underscore.',
    ],
    question: [
      'Редактор открыт в Codespaces на ноутбуке Windows. Какую систему характеризует вывод uname -s в этом терминале?',
      'You open Codespaces on a Windows laptop. Which system does uname -s in that terminal describe?',
    ],
    options: [
      ['Ноутбук', 'The laptop'],
      ['Удалённую среду', 'The remote environment'],
      ['Браузер', 'The browser'],
    ],
    correct: 1,
    why: [
      'Место выполнения задаёт подключение терминала. После занятия откройте список Codespaces, рядом со средой выберите … → Stop codespace.',
      'The terminal connection determines where commands run. After class, go to the list of codespaces and select … → Stop codespace beside your environment.',
    ],
    source: [
      'GitHub Docs · Codespaces',
      'https://docs.github.com/en/codespaces/developing-in-a-codespace/creating-a-codespace-from-a-template',
      'When you create a codespace from a template, it is always opened in the Visual Studio Code web client.',
      'При создании среды Codespaces из шаблона она всегда открывается в веб-клиенте Visual Studio Code.',
    ],
  },
  {
    title: 'The prompt and Enter',
    goal: [
      'Различайте приглашение, свою команду и ответ терминала.',
      'Tell the prompt, your input and the resulting output apart.',
    ],
    theory: [
      [
        'В строке student@lab:~$ echo ready часть до знака $ включительно — приглашение. Его вывела оболочка. Обычно оно подсказывает имя пользователя, имя машины и расположение. Оформление меняется, у вас может быть только значок стрелки.',
        'In student@lab:~$ echo ready everything up to and including $ is the prompt. The shell displayed it. It often shows a user, a machine and a location. Its appearance varies. Yours might just be an arrow.',
      ],
      [
        'Введите echo ready без приглашения. До нажатия Enter исправьте опечатку клавишей Backspace. Нажмите Enter один раз. Под командой появится ready. Когда оболочка снова покажет приглашение, можно вводить следующую команду.',
        'Type echo ready without the prompt. Before pressing Enter, use Backspace to fix any typo. Press Enter once. You should see ready on the next line. When the prompt reappears, the shell is ready for another command.',
      ],
      [
        'Если после незакрытой кавычки появилась новая строка с символом >, Bash ждёт продолжения. В пустом учебном терминале нажмите Ctrl+C, чтобы отменить незавершённый ввод. Наберите команду заново.',
        'If you leave a quote open and see a line starting with >, Bash is waiting for more input. At this unfinished practice prompt, press Ctrl+C to cancel the line. Type the command again.',
      ],
    ],
    example: 'echo ready',
    result: 'ready',
    read: [
      'Результат ready не нужно вводить второй раз. Для определения текущего пользователя есть отдельная команда whoami. Запомнить легко — английское Who am I? пишется слитно и без вопросительного знака.',
      'Do not enter ready again. A separate command, whoami, identifies the current user. Think of “Who am I?” typed as one word without punctuation.',
    ],
    task: [
      'Узнайте имя пользователя тренажёра. Затем повторите в настоящем терминале. Там имя может отличаться от вашего логина GitHub.',
      'Find the simulator username. Repeat in your real terminal. The result can differ from your GitHub login.',
    ],
    command: 'whoami',
    hint: ['Наберите who, am и i слитно, в нижнем регистре.', 'Join who, am and i in lowercase.'],
    fail: [
      'Скопированный знак $ воспринимается как отдельное слово. Уберите приглашение и оставьте только команду.',
      'A copied prompt dollar sign is treated as a separate word. Enter only the command.',
    ],
    question: [
      'В инструкции написано lab:~$ whoami, ниже — student. Что набрать самостоятельно?',
      'The example reads lab:~$ whoami, with student below it. What do you type?',
    ],
    options: [
      ['student', 'student'],
      ['$ whoami', '$ whoami'],
      ['whoami', 'whoami'],
    ],
    correct: 2,
    why: [
      'lab:~$ уже вывела оболочка, а student вернула команда. Меняться могут обе части.',
      'The shell printed lab:~$ and the command returned student. Both can vary.',
    ],
    source: [
      'Linux manual · whoami(1)',
      man + 'man1/whoami.1.html',
      'Print the user name associated with the current effective user ID.',
      'Вывести имя пользователя, соответствующее текущему эффективному идентификатору пользователя.',
    ],
  },
  {
    title: 'Commands, arguments and options',
    goal: [
      'Составьте команду из трёх частей и предскажите результат до запуска.',
      'Assemble a three-part command and predict the result before running it.',
    ],
    theory: [
      [
        'Каталог — папка. Команда ls обычно перечисляет содержимое папки. Например, ls /etc покажет имена в системном каталоге /etc. Иногда нужно увидеть только имя самой папки. За это отвечает опция -d.',
        'A directory is a folder. The ls command usually lists its contents. For example, ls /etc shows names inside the system directory /etc. To list the directory itself, use the -d option.',
      ],
      [
        'В строке ls -d /etc первое слово выбирает программу. Остальные слова передаются ей как аргументы. Аргумент -d задаёт режим работы, это опция. Аргумент /etc указывает объект действия, его ещё называют операндом.',
        'In ls -d /etc the first word selects the program. The remaining words are its arguments. The argument -d selects a behavior and is called an option. The argument /etc names the object of the operation and is called an operand.',
      ],
      [
        'Bash отделяет слова пробелами. Смысл -d определяет программа ls. Та же буква у другой программы может иметь другое значение. Если написать ls-d без пробела, оболочка будет искать программу с именем ls-d.',
        'Bash separates words at spaces. The ls program decides what -d means. Another program can use the same letter differently. Without the space, the shell looks for a program called ls-d.',
      ],
    ],
    example: 'ls -d /etc',
    result: '/etc',
    read: [
      'В ответе одна строка. Уберите -d в настоящей среде, чтобы увидеть содержимое. Оба варианта только запрашивают список.',
      'The result is one line. Try removing -d in your real environment to see the contents. Both forms only request a listing.',
    ],
    task: [
      'Покажите сам каталог /usr без списка его содержимого. Измените в примере только объект действия.',
      'Show the directory /usr itself without listing its contents. Change only the operand in the example.',
    ],
    command: 'ls -d /usr',
    hint: ['Сохраните ls и -d. Замените /etc на /usr.', 'Keep ls and -d. Replace /etc with /usr.'],
    fail: [
      'Проверьте три слова. В начале ls стоит строчная латинская L, перед d нужен короткий дефис.',
      'Check the three words. The first letter of ls is a lowercase L. Use a short hyphen before d.',
    ],
    question: [
      'В команде ls -d /usr какой аргумент изменяет режим работы ls?',
      'Which argument changes how ls works in ls -d /usr?',
    ],
    options: [
      ['-d', '-d'],
      ['/usr', '/usr'],
      ['ls', 'ls'],
    ],
    correct: 0,
    why: [
      'Опция -d меняет поведение. Путь /usr выбирает каталог, а ls задаёт программу.',
      'The -d option changes behavior. The path /usr selects a directory and ls names the program.',
    ],
    source: [
      'Linux manual · ls(1)',
      man + 'man1/ls.1.html',
      'list directories themselves, not their contents',
      'Показывать сами каталоги, а не их содержимое.',
    ],
  },
  {
    title: 'Finding help',
    goal: [
      'Найдите синтаксис незнакомой команды и отличите обязательное от необязательного.',
      'Find the syntax of an unfamiliar command and distinguish required parts from optional ones.',
    ],
    theory: [
      [
        'Начните с type и имени команды. Если видите shell builtin, запросите справку Bash через help и имя. Для отдельной программы GNU, например ls, попробуйте ls --help. Два дефиса перед help важны.',
        'Start with type followed by the name. If it says shell builtin, use the Bash help command with that name. For a GNU program such as ls, try ls --help. Both hyphens matter.',
      ],
      [
        'У встроенной команды help есть краткий режим -s. В строке ниже после двоеточия приведена форма вызова. Квадратные скобки в этой записи обозначают необязательную часть. Многоточие означает, что аргумент можно повторять. Сами скобки и многоточие набирать не нужно.',
        'Bash help supports a short form, -s. The text after the colon below shows how to invoke the command. Here square brackets mark optional parts and dots indicate repetition. Omit the brackets and dots when typing.',
      ],
      [
        'Для более подробного описания внешней программы попробуйте man ls. Если страница открылась, нажмите /, введите directory и нажмите Enter для поиска. Клавиша q закрывает обычный просмотрщик. В минимальной системе man может отсутствовать, тогда откройте ссылку на руководство ниже.',
        'For more on an external program, try man ls. If the page opens, press /, type directory and press Enter to search. Press q to exit the usual pager. Minimal installations may omit man. In that case use the manual link below.',
      ],
    ],
    example: 'help -s echo',
    result: 'echo: echo [-neE] [arg ...]',
    read: [
      'По этой записи echo допускает запуск без аргументов. Тогда вы увидите пустую строку. Сравните с echo ready. В разных версиях Bash оформление справки может различаться.',
      'This syntax allows echo to run without arguments. It then prints a blank line. Compare that with echo ready. Help formatting varies by Bash version.',
    ],
    task: [
      'Запросите краткую справку о встроенной команде type. Найдите первое name без квадратных скобок.',
      'Ask for the short synopsis of the builtin type. Find the first name outside square brackets.',
    ],
    command: 'help -s type',
    hint: [
      'В примере замените последнее слово. Краткий режим -s оставьте.',
      'Replace the final word of the example. Keep the short option -s.',
    ],
    fail: [
      'type help выясняет вид команды help. Для вывода справки первым словом должно быть help.',
      'type help identifies help. To read help, put help first.',
    ],
    question: [
      'Справка показывает type [-afptP] name [name ...]. Какая запись проверит имя echo?',
      'The synopsis reads type [-afptP] name [name ...]. Which call checks echo?',
    ],
    options: [
      ['type [echo]', 'type [echo]'],
      ['type echo', 'type echo'],
      ['type name echo ...', 'type name echo ...'],
    ],
    correct: 1,
    why: [
      'Вместо name подставьте имя. В этом упражнении опции не нужны. Для повторения попробуйте type uname.',
      'Replace name with the command name. No options are required here. For another example try type uname.',
    ],
    source: [
      'MIT · The Missing Semester',
      'https://missing.csail.mit.edu/2020/course-shell/',
      'If you ever want more information about a program’s arguments, inputs, outputs, or how it works in general, give the man program a try.',
      'Если хотите подробнее узнать об аргументах, вводе, выводе или работе программы, попробуйте команду man.',
    ],
  },
];
export const ids = lessons.map((_, i) => unit.id + '.' + String(i + 1).padStart(2, '0'));
export const route = (i: number) => '#lesson/' + ids[i];
export const title = (i: number): Pair => [unit.lessons[i], lessons[i].title];
export const responses: Record<string, string> = {
  uname: 'Linux',
  'uname -s': 'Linux',
  'cat /etc/os-release': 'NAME="Ubuntu"\nID=ubuntu',
  'type uname': 'uname is /usr/bin/uname',
  'type echo': 'echo is a shell builtin',
  'echo "$BASH_VERSION"': '5.2.15(1)-release',
  'echo ready': 'ready',
  whoami: 'student',
  'ls -d /etc': '/etc',
  'ls -d /usr': '/usr',
  'help -s echo': 'echo: echo [-neE] [arg ...]',
  'help -s type': 'type: type [-afptP] name [name ...]',
};
