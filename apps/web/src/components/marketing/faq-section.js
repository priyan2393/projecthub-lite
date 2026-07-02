"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "Who is ProjectHub Lite for?",
      answer: "ProjectHub Lite is designed for students, freelancers, and small teams who need a clean, simple, and clutter-free workspace to organize projects and track progress without heavy overhead.",
    },
    {
      question: "Can students use this for assignments?",
      answer: "Yes, absolutely! It is perfect for tracking project milestones, managing task lists, setting due dates, and organizing coursework assignments.",
    },
    {
      question: "Can freelancers manage client projects?",
      answer: "Yes. Freelancers can manage multiple client projects, assign project owners, check off scope tasks, and keep contextual notes all in one workspace.",
    },
    {
      question: "Does it include AI features?",
      answer: "AI task breakdowns and automated plan generation are currently on our future roadmap (as shown in the AI Preview section) and will roll out in upcoming updates.",
    },
    {
      question: "Is this a full project management tool?",
      answer: "It is a lightweight, simplified alternative to heavy enterprise tools. It focuses purely on the essential features you need to get work done—projects, tasks, notes, members, and progress metrics.",
    },
  ];

  return (
    <section id="faq" className="py-12 md:py-20 border-t border-border bg-background">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-10 md:mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl">
            Find answers to common questions about ProjectHub Lite's workspace, features, and target users.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="max-w-3xl mx-auto border-t border-border">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="border-b border-border">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex w-full items-center justify-between py-5 text-left font-medium text-foreground hover:text-foreground/80 transition-colors focus-visible:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold">{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-muted-foreground transition-transform duration-200 shrink-0 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Collapsible Content */}
                {isOpen && (
                  <div className="pb-5 text-sm text-muted-foreground leading-relaxed animate-in fade-in slide-in-from-top-1 duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
