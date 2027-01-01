import { Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    "id": 1,
    "role": "Summer Intern",
    "company": "Boeing",
    "period": "Summer 2025",
    "location": "",
    "responsibilities": [
      "Containerized internal applications with Docker so engineers could test and deploy them consistently across Linux systems.",
      "Worked with engineers to design, test and deploy tools in a custom emulator environment."
    ],
    "technologies": [
      "Docker",
      "Linux",
      "Git"
    ]
  },
  {
    "id": 2,
    "role": "Undergraduate Researcher",
    "company": "Hume Center · Spectrum Division",
    "period": "Fall 2024 – Spring 2025",
    "location": "Blacksburg, VA",
    "responsibilities": [
      "Studied Wi-Fi and Bluetooth spectrum plots to detect unusual radio signals. Compared feature extraction methods, dimensionality reduction with UMAP and clustering with K-means."
    ],
    "technologies": [
      "Python",
      "TensorFlow",
      "PyTorch",
      "scikit-learn"
    ]
  },
  {
    "id": 3,
    "role": "Research Intern",
    "company": "NSF REU · Salisbury University",
    "period": "Summer 2024",
    "location": "Salisbury, MD",
    "responsibilities": [
      "Built an oyster detector that identified oysters and their orientation with 76% precision and annotated video at 40 frames per second.",
      "Deployed a Streamlit app for live detection, image and video uploads, and a gallery of saved annotations."
    ],
    "technologies": [
      "YOLO",
      "Streamlit",
      "Google Cloud",
      "SQL",
      "Docker"
    ]
  },
  {
    "id": 4,
    "role": "Research Assistant",
    "company": "REACH Lab · Virginia Tech",
    "period": "Spring 2024",
    "location": "Blacksburg, VA",
    "responsibilities": [
      "Interviewed hospital educators about lesson planning, student assessment and generative AI. Coded hour-long interviews to identify where teachers needed better tools.",
      "Co-authored a CSCW poster on connectivity and communication barriers in hospital classrooms."
    ],
    "technologies": [
      "Interviews",
      "Thematic analysis",
      "Human-computer interaction"
    ]
  },
  {
    "id": 5,
    "role": "Research Intern",
    "company": "Jefferson Lab",
    "period": "Fall 2022 – Spring 2023",
    "location": "",
    "responsibilities": [
      "Built a data management interface used across 11 departments. Imported legacy and revised Work Control Documents and wrote queries to display their records in a grid."
    ],
    "technologies": [
      "HTML5",
      "Adobe ColdFusion",
      "CSV"
    ]
  },
  {
    "id": 6,
    "role": "Treasurer",
    "company": "National Society of Black Engineers · Virginia Tech",
    "period": "",
    "location": "Blacksburg, VA",
    "responsibilities": [
      "Raised funds and managed a $16,000 chapter budget for professional development and programming serving more than 200 members."
    ],
    "technologies": [
      "Fundraising",
      "Budget management"
    ]
  },
  {
    "id": 7,
    "role": "Regional Leadership Chair",
    "company": "National Society of Black Engineers",
    "period": "",
    "location": "Seven states",
    "responsibilities": [
      "Designed leadership training for a region serving over 4,000 students. Led planning for a three-day conference with more than 200 members from 14 chapters."
    ],
    "technologies": [
      "Curriculum design",
      "Conference planning"
    ]
  },
  {
    "id": 8,
    "role": "External Affairs Chair",
    "company": "NSBE · Virginia Tech",
    "period": "",
    "location": "Blacksburg, VA",
    "responsibilities": [
      "Coordinated off-campus events, transportation and corporate partnerships for a chapter of more than 200 members."
    ],
    "technologies": [
      "Sponsorships",
      "Event logistics"
    ]
  },
  {
    "id": 9,
    "role": "Speakers & Workshop Chair",
    "company": "NSBE · Fall Regional Conference",
    "period": "",
    "location": "",
    "responsibilities": [
      "Coordinated more than 30 speakers and workshops for a conference attended by over 1,000 people. Worked with the regional board and planning committee for three months."
    ],
    "technologies": [
      "Program coordination"
    ]
  },
  {
    "id": 10,
    "role": "Undergraduate Council Member",
    "company": "NSBE · Virginia Tech",
    "period": "",
    "location": "Blacksburg, VA",
    "responsibilities": [
      "Elected to the council to organize events and reach out to sponsors for a chapter of over 200 members."
    ],
    "technologies": [
      "Outreach",
      "Event planning"
    ]
  },
  {
    "id": 11,
    "role": "Rotational Program Participant",
    "company": "NSBE · Virginia Tech",
    "period": "",
    "location": "Blacksburg, VA",
    "responsibilities": [
      "Rotated through assignments with more than 10 board members, contributing to public relations, company outreach and trip planning."
    ],
    "technologies": [
      "Public relations",
      "Logistics"
    ]
  },
  {
    "id": 12,
    "role": "Accessibility Design Team Member",
    "company": "Juvo · Archimedes",
    "period": "2023 – 2024",
    "location": "Blacksburg, VA",
    "responsibilities": [
      "Worked on an eight-person team exploring wheelchair control through brain signals. Used OpenBCI to compare EEG patterns across experimental tasks."
    ],
    "technologies": [
      "OpenBCI",
      "EEG analysis"
    ]
  },
  {
    "id": 13,
    "role": "Summer STEM Participant",
    "company": "U.S. Naval Academy",
    "period": "2021",
    "location": "",
    "responsibilities": [
      "Built hands-on engineering projects during a weeklong STEM program covering pneumatic systems, hydroelectric power and mechanics."
    ],
    "technologies": [
      "Pneumatics",
      "Hydroelectricity",
      "Circuits"
    ]
  }
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary text-glow">Experience</span>
        </h2>
        <div className="relative border-l-2 border-primary/30 ml-4">
          {experiences.map((experience) => (
            <div
              key={experience.id}
              className="group relative pl-4 sm:pl-8 pb-12 last:pb-0"
            >
              {/* Timeline dot */}
              <div
                className="absolute -left-[9px] top-6
  w-4 h-4 rounded-full bg-primary
  shadow-[0_0_12px_var(--color-primary)]
  transition-transform duration-300
  group-hover:scale-125"
              />

              {/* Experience card */}
              <div className="gradient-border rounded-2xl p-4 sm:p-6 text-left card-hover [overflow-wrap:anywhere]">
                <h3 className="text-lg sm:text-xl font-semibold">{experience.role}</h3>

                <p className="text-primary font-medium">{experience.company}</p>

                <div className="flex flex-wrap gap-4 mt-2 text-sm text-foreground/60">
                  {experience.period && (<span className="flex items-center gap-2">
                    <Calendar size={16} />
                    {experience.period}
                  </span>)}

                  {experience.location && (<span className="flex items-center gap-2">
                    <MapPin size={16} />
                    {experience.location}
                  </span>)}
                </div>
                <ul className="mt-4 space-y-2 list-disc pl-5">
                  {experience.responsibilities.map((responsibility) => (
                    <li
                      key={responsibility}
                      className="text-foreground/75 leading-relaxed"
                    >
                      {responsibility}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-5">
                  {experience.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium
      rounded-full bg-primary/10 text-primary
      border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
