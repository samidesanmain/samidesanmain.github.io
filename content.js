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
    },
    {
      type: "youtube",
      url: "https://youtu.be/bB09G3hIIyU",
      title: "Login Form",
      category: "Applications",
      description: "A login form activity, shown in a video demo.",
      pdf: "files/login-form.pdf",
    },
    {
      type: "youtube",
      url: "https://youtu.be/1nMNTMpkyAY",
      title: "Point of Sale",
      category: "Applications",
      description:
        "TechHub POS, a Java Swing desktop app: cashier login, a product entry form for adding, updating and deleting products (with category, stock and image), and an order screen that totals the cart with 12% VAT.",
      pdf: "files/point-of-sale.pdf",
      shots: [
        { src: "images/pos-1.png", caption: "POSMain.java" },
        { src: "images/pos-2.png", caption: "LoginForm.java" },
        { src: "images/pos-3.png", caption: "ProductEntryForm.java" },
        { src: "images/pos-4.png", caption: "Product.java" },
      ],
    },
  ],
};
