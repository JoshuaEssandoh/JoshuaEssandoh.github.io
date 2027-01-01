import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";

const projects = [
  {
    "id": 1,
    "githubUrl": "https://github.com/JoshuaEssandoh/VTHacks13",
    "title": "Voice-Powered Reading Assistant",
    "description": "Won first place at VTHacks 13 in 2025. Our team combined live camera capture, text recognition and spoken interaction so visually impaired readers could read and summarize books hands-free.",
    "tags": [
      "Tesseract.js",
      "OCR",
      "LLMs"
    ]
  },
  {
    "id": 2,
    "title": "Restaurant Order Tracker",
    "description": "Built with a four-person team. Separate queues preserve order within standard and rush tickets, from entry through cooking and service. The project passed 62 tests.",
    "tags": [
      "Java",
      "MVC",
      "JUnit"
    ]
  },
  {
    "id": 3,
    "githubLinks": [
      {
        "label": "App",
        "url": "https://github.com/JoshuaEssandoh/theoysterreu"
      },
      {
        "label": "Frontend",
        "url": "https://github.com/JoshuaEssandoh/react-oysterreu"
      },
      {
        "label": "API",
        "url": "https://github.com/JoshuaEssandoh/oysterreu-api"
      }
    ],
    "title": "Visual Identification of Oysters Using Machine Learning",
    "description": "Co-authored and presented our research at IEEE Big Data 2024. Our model detected oysters and their orientation in underwater imagery at 40 frames per second.",
    "tags": [
      "Computer vision",
      "YOLO"
    ]
  },
  {
    "id": 4,
    "title": "Designing Technology to Support the Hospital Classroom",
    "description": "Our 2024 CSCW poster, Preliminary Findings, drew on six interviews to show how unreliable internet and communication gaps affect hospital teachers.",
    "tags": [
      "CSCW",
      "Education"
    ]
  },
  {
    "id": 5,
    "title": "Video Game Sales & Reviews Analysis",
    "description": "Compared sales estimates on 234 held-out releases. A simple median estimate beat linear regression, with a mean absolute error of 0.387 versus 0.480. Published the results with accessible charts.",
    "tags": [
      "Python",
      "pandas",
      "scikit-learn"
    ]
  },
  {
    "id": 6,
    "title": "ARC LLM Model Matchmaker",
    "description": "Compared four language models on four task types using consistent prompts and fresh conversations. Scored correctness, instruction following and clarity, and recorded response times.",
    "tags": [
      "Virginia Tech ARC",
      "Open WebUI"
    ]
  },
  {
    "id": 7,
    "title": "Get to Know Joshua",
    "description": "Built a quiz website that checks answers on the server using records stored in SQLite. Deployed the containerized app on Virginia Tech Discovery.",
    "tags": [
      "Flask",
      "SQLite",
      "Linux"
    ]
  },
  {
    "id": 8,
    "githubUrl": "https://github.com/JoshuaEssandoh/CS2114_project1",
    "title": "Super Sports Prediction",
    "description": "Co-developed a simulator that weighs team ratings, win percentages and recent streaks. It displays the projected winner alongside the statistics behind the pick.",
    "tags": [
      "Java",
      "JUnit",
      "Simulation"
    ]
  },
  {
    "id": 9,
    "githubUrl": "https://github.com/JoshuaEssandoh/CS2114_project2",
    "title": "SoundStack",
    "description": "Built playlist and song operations with a team using generic data structures. Tested invalid operations and exception handling with JUnit.",
    "tags": [
      "Java",
      "JUnit"
    ]
  },
  {
    "id": 10,
    "title": "Syllabus Expert",
    "description": "Configured a course assistant around a supplied syllabus. Tested factual and policy questions with web search off to see where missing context affected its answers.",
    "tags": [
      "Open WebUI",
      "LLMs"
    ]
  },
  {
    "id": 11,
    "title": "Skin Tone & Lighting",
    "description": "Built a hackathon prototype to assess lighting on underrepresented skin tones. Connected a convolutional neural network to a browser interface.",
    "tags": [
      "CNN",
      "JavaScript",
      "HTML/CSS"
    ]
  },
  {
    "id": 12,
    "githubUrl": "https://github.com/JoshuaEssandoh/Vinyasa",
    "title": "Women’s Empowerment Yoga App",
    "description": "Designed an accessible interface in Figma and built responsive React components to guide users through structured yoga flows at a 2024 hackathon.",
    "tags": [
      "React",
      "Figma"
    ]
  },
  {
    "id": 24,
    "title": "Interrupt-Driven MSP432 Task Suite",
    "githubUrl": "https://github.com/JoshuaEssandoh/ECE2564-Project3",
    "description": "Built six hardware tasks in C, including a millisecond stopwatch and an RGB mixer. Used interrupts to let the processor sleep between events and adjusted the timer settings to stabilize joystick readings.",
    "tags": ["ECE 2564", "C", "MSP432", "PWM"]
  },
  {
    "id": 25,
    "title": "Bricks Breaker Embedded Arcade Game",
    "githubUrl": "https://github.com/JoshuaEssandoh/ECE2564-Project2",
    "description": "Built a six-screen arcade game for a 128×128 LCD. Implemented ball movement, brick collisions and scoring, and added button navigation when one joystick axis stopped responding.",
    "tags": ["ECE 2564", "C", "MSP432", "ADC", "SPI"]
  },
  {
    "id": 26,
    "title": "MSP432 Minesweeper Prototype",
    "githubUrl": "https://github.com/JoshuaEssandoh/ECE2564-Project1",
    "description": "Used C structs and enums to track flags, count neighboring mines and reveal empty regions with recursive flood fill. Displayed the board on a BoosterPack LCD and investigated issues with serial input and mine placement.",
    "tags": ["ECE 2564", "C", "UART", "SPI"]
  },
  {
    "id": 13,
    "title": "Automatic Digital Blood Pressure Cuff",
    "description": "Calibrated a pressure transducer and connected a pump, valve and sensor to an Arduino to automate cuff inflation and deflation.",
    "tags": [
      "Arduino",
      "INA126",
      "Circuits"
    ]
  },
  {
    "id": 14,
    "title": "Quarterback Rating Sorter",
    "description": "Wrote an assembly program to grade and sort quarterback ratings and designed arithmetic and logic units using multiplexers, decoders and flip-flops.",
    "tags": [
      "Assembly",
      "Digital logic"
    ]
  },
  {
    "id": 15,
    "title": "Smart Mirror",
    "description": "Worked with six peers to build a six-inch smart mirror using an acrylic mirror and a matching automotive display.",
    "tags": [
      "Hardware",
      "Prototyping"
    ]
  },
  {
    "id": 16,
    "title": "Flexible Clean Generator",
    "description": "Designed a compact generator with a detachable water wheel to explore small-scale electricity generation in the home.",
    "tags": [
      "Engineering design"
    ]
  },
  {
    "id": 17,
    "githubUrl": "https://github.com/JoshuaEssandoh/Projects/blob/main/bank-account.zip",
    "title": "ATM Simulator",
    "description": "Implemented checking and savings accounts with account-number and password prompts. Practiced object lifecycles, constructors and pointers.",
    "tags": [
      "C++",
      "OOP"
    ]
  },
  {
    "id": 18,
    "title": "Prim’s Minimum Spanning Tree",
    "description": "Implemented Prim’s algorithm to connect a weighted graph while minimizing the total weight of the selected edges.",
    "tags": [
      "Python",
      "Graph theory"
    ]
  },
  {
    "id": 19,
    "title": "Wannabe Palindrome",
    "description": "Searched strings up to 10,000 characters long for the longest substring allowing one interior mismatch. Checked the results with WebCAT.",
    "tags": [
      "Python",
      "Algorithms"
    ]
  },
  {
    "id": 20,
    "title": "Weather Station Toolkit",
    "description": "Filtered invalid rainfall readings and summarized valid observations. Documented test cases for ties and empty datasets.",
    "tags": [
      "Python",
      "Data validation"
    ]
  },
  {
    "id": 21,
    "title": "Iris Statistics",
    "description": "Analyzed distributions across three iris species and checked dataset dimensions and class counts independently.",
    "tags": [
      "Python",
      "Statistics"
    ]
  },
  {
    "id": 22,
    "title": "Spam or Ham?",
    "description": "Calculated likelihoods and posterior probabilities by hand to explore how a Bernoulli Naive Bayes classifier can misclassify email.",
    "tags": [
      "Probability",
      "Naive Bayes"
    ]
  },
  {
    "id": 23,
    "title": "Personal Portfolio",
    "description": "Built this responsive site with keyboard navigation, a persistent theme preference and motion settings that respect the visitor’s device.",
    "tags": [
      "React",
      "Tailwind CSS",
      "Vite"
    ],
    "githubUrl": "https://github.com/JoshuaEssandoh/JoshuaEssandoh.github.io/tree/main"
  }
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary text-glow">Projects</span>
        </h2>

        <p className="text-foreground/70 text-center max-w-2xl mx-auto mb-12">
          Research publications, hackathon builds and coursework in software, machine learning and hardware.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/JoshuaEssandoh"
            target="_blank"
            rel="noopener noreferrer"
            className="cosmic-button inline-flex items-center gap-2 group"
          >
            View My GitHub
            <ArrowRight
              size={18}
              className="transition-transform duration-300
      group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
