/* ==========================================================================
   YOUR CONTENT — this is the only file you need to edit.

   SCREENSHOTS / PHOTOS
     Put image files in the "images" folder, then either
       one image:       { type: "image", src: "images/photo.jpg", title: "..." }
       several images:  { type: "image", title: "...", shots: [
                            { src: "images/a.png", caption: "Part one" },
                            { src: "images/b.png", caption: "Part two" } ] }

   YOUTUBE VIDEOS
     Paste any normal YouTube link (watch?v=, youtu.be/, shorts/, embed/):
                        { type: "youtube", url: "https://youtu.be/XXXXXXXXXXX", title: "..." }
     The thumbnail is fetched from YouTube automatically. A video can also
     have "shots" — they're shown under the video when it's opened.

   OPTIONAL FIELDS (any item)
     category:    "OOP Concepts"  → filter buttons are made from categories automatically
     date:        "Mar 2026"
     description: shown under the activity when it's opened
     pdf:         "files/my-activity.pdf"  → adds an "Open PDF" link
     reflection:  what you learned → shown in the viewer and in the Reflections section
     size:        "wide" or "tall" to make a card span two columns / two rows

   The order here is the order on the page.
   ========================================================================== */

window.PORTFOLIO = {
  name: "Johanne Samuel Delos Santos",
  highlight: "Delos Santos", // the end of your name shown in orange
  role: "Advanced Programming · Java",
  tagline: "My Java activities, from object-oriented programming concepts to working desktop applications.",

  // Set to true to also show "Photos" / "Videos" filter buttons.
  typeFilters: false,

  activities: [
    {
      type: "image",
      title: "Inheritance",
      category: "OOP Concepts",
      description:
        "Java programs showing single, multilevel and hierarchical inheritance: subclasses reusing the methods of their parent classes, each shown with its console output.",
      pdf: "files/inheritance.pdf",
      reflection:
        "This activity showed me how a subclass can reuse the methods of its parent instead of rewriting them. Building single, multilevel and hierarchical examples made the difference clear: in multilevel inheritance, class Z could call methods from both X and Y, while in hierarchical inheritance B, C and D all shared methodA() from class A. Seeing the console output confirm each call helped me understand the \"is-a\" relationship between classes and why inheritance cuts down on duplicate code and makes larger programs easier to organize.",
      shots: [
        { src: "images/inheritance-1.png", caption: "Single Inheritance" },
        { src: "images/inheritance-2.png", caption: "Multilevel Inheritance" },
        { src: "images/inheritance-3.png", caption: "Hierarchical Inheritance (Example A)" },
        { src: "images/inheritance-4.png", caption: "Hierarchical Inheritance (Example B)" },
      ],
    },
    {
      type: "image",
      title: "Polymorphism",
      category: "OOP Concepts",
      description:
        "Method overriding and overloading in Java: the same method call behaving differently for an Animal, a Bird and a Cat, then overloading and overriding combined in one program.",
      pdf: "files/polymorphism.pdf",
      reflection:
        "Here I learned that one method name can behave differently depending on the object it is called on. With overriding, calling AnimalSound() on an Animal, a Bird and a Cat printed three different results even though the call looked exactly the same. The last program combined both ideas: ChildClass overrode display(name), while FriendClass overloaded it with an extra age parameter. This showed me how polymorphism keeps code flexible: a new class can change its behaviour without changing the code that calls it.",
      shots: [
        { src: "images/polymorphism-1.png", caption: "Basic Method Overriding" },
        { src: "images/polymorphism-2.png", caption: "Method Overriding" },
        { src: "images/polymorphism-3.png", caption: "Method Overloading & Overriding Combined" },
      ],
    },
    {
      type: "image",
      title: "Abstraction",
      category: "OOP Concepts",
      description:
        "Abstract classes with abstract and regular methods, plus encapsulation with private fields, getters and setters, including reading user input with Scanner.",
      pdf: "files/abstraction.pdf",
      reflection:
        "This activity covered two ways of hiding details: abstraction and encapsulation. With an abstract Animal class, I defined what every animal must do (AnimalSound) and let Bird decide how to do it, while still sharing a regular method like Sleeping(). For encapsulation, I kept fields private and used getters and setters, including one that received an age typed in through Scanner. I learned that hiding data behind methods protects it from careless changes and lets other code use a class without knowing how it works inside.",
      shots: [
        { src: "images/abstraction-1.png", caption: "Basic Abstraction" },
        { src: "images/abstraction-2.png", caption: "Abstraction with Abstract and Regular Methods Combined" },
        { src: "images/abstraction-3.png", caption: "Basic Encapsulation" },
        { src: "images/abstraction-4.png", caption: "Encapsulation with Scanner Input" },
        { src: "images/abstraction-5.png", caption: "Encapsulation with Multiple Variables" },
      ],
    },
    {
      type: "youtube",
      url: "https://youtu.be/ixS3F_P2pOo",
      title: "Simple Calculator",
      category: "Applications",
      description: "Activity #1: a simple calculator program, shown in a video demo.",
      pdf: "files/simple-calculator.pdf",
      reflection:
        "My first activity was a calculator with fields for two numbers, a result field and buttons for each operation. It taught me the basics of event handling: connecting each button to code that reads the inputs, computes the answer and shows it on screen. It also made me think about cases that can break a program, like dividing by zero or leaving a field empty. It was a small program, but it gave me the foundation for the GUI work in my later activities.",
    },
    {
      type: "youtube",
      url: "https://youtu.be/bB09G3hIIyU",
      title: "Login Form",
      category: "Applications",
      description: "A login form activity, shown in a video demo.",
      pdf: "files/login-form.pdf",
      reflection:
        "The login form taught me how an application checks a user before letting them in. I built the form's fields and buttons, read the username and password that were typed, and showed a message depending on whether they were correct. I also learned why a password field should hide what is typed. I built on the same idea later for the cashier login of my Point of Sale system, so this activity connected directly to my final project.",
    },
    {
      type: "youtube",
      url: "https://youtu.be/1nMNTMpkyAY",
      title: "Point of Sale",
      category: "Applications",
      description:
        "TechHub POS, a Java Swing desktop app: cashier login, a product entry form for adding, updating and deleting products (with category, stock and image), and an order screen that totals the cart with 12% VAT.",
      pdf: "files/point-of-sale.pdf",
      reflection:
        "The Point of Sale system was my biggest project and brought everything together. It has a cashier login, a product entry form for adding, updating and deleting products with their category, stock and image, and an order screen that computes the subtotal, 12% VAT and total. I split it into separate classes (POSMain, LoginForm, ProductEntryForm and Product), which put the object-oriented ideas from the earlier activities into practice. Making all the screens work together taught me how to plan a complete application, not just a single feature.",
      shots: [
        { src: "images/pos-1.png", caption: "POSMain.java" },
        { src: "images/pos-2.png", caption: "LoginForm.java" },
        { src: "images/pos-3.png", caption: "ProductEntryForm.java" },
        { src: "images/pos-4.png", caption: "Product.java" },
      ],
    },
  ],
};
