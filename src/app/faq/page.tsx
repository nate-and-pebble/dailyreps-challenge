"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, HelpCircle, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "What is The Last 100?",
    answer:
      "The Last 100 is a community fitness challenge where participants commit to 100 consecutive days of daily workouts. It was created by Skye, a fitness influencer with over 160K followers on Instagram, as his final and most ambitious fitness challenge. The goal is simple: show up every day for 100 days straight and prove that discipline beats motivation.",
  },
  {
    question: "How do I check in?",
    answer:
      "After completing your daily workout, open the app and hit the check-in button. You can optionally add a progress photo and a short note about your workout. Your streak counter updates automatically, and your check-in appears on the community feed for others to see and support.",
  },
  {
    question: "Is it free?",
    answer:
      "Yes, The Last 100 is completely free to join and participate in. There are no hidden fees, premium tiers, or paid features. The challenge is about community and commitment, not profit.",
  },
  {
    question: "Can I join late?",
    answer:
      "Absolutely. You can join the challenge at any point. Your personal 100-day streak starts from your first check-in. While the community challenge has an official start date, what matters most is your own consistency — so jump in whenever you're ready.",
  },
  {
    question: "What counts as a workout?",
    answer:
      "Any intentional physical activity counts. Gym sessions, running, cycling, yoga, swimming, bodyweight exercises at home, martial arts, hiking, dance classes — if you moved your body with purpose, it counts. The challenge is about building a daily habit, not prescribing a specific routine.",
  },
  {
    question: "Do I need equipment?",
    answer:
      "Not at all. Plenty of participants complete the challenge with nothing but bodyweight exercises. Push-ups, squats, planks, burpees, running — you can build an incredible 100-day streak without touching a single piece of equipment. Use what you have access to.",
  },
  {
    question: "What if I miss a day?",
    answer:
      "If you miss a day, your current streak resets to zero. That's the hard truth of the challenge — and it's what makes it meaningful. But missing a day doesn't mean you're out. Reset, start a new streak, and keep going. Many people in the community have bounced back from a missed day and still finished strong.",
  },
  {
    question: "How does the leaderboard work?",
    answer:
      "The leaderboard ranks participants by their current streak (consecutive days checked in), with ties broken by total check-ins and then longest streak. It updates in real time as people check in. Climbing the leaderboard isn't the point — but it's a nice bonus for staying consistent.",
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-border last:border-b-0">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between py-5 text-left transition-colors hover:text-electric"
      >
        <span className="text-base font-medium pr-4 sm:text-lg">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0"
        >
          <ChevronDown className="h-5 w-5 text-muted" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-muted leading-relaxed text-sm sm:text-base">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-4 py-12">
        {/* Header */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-electric transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>

        <div className="flex items-center gap-3 mb-3">
          <HelpCircle className="h-7 w-7 text-electric" />
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h1>
        </div>
        <p className="text-muted text-lg mb-10 max-w-xl">
          Everything you need to know about The Last 100 challenge.
        </p>

        {/* FAQ Accordion */}
        <div className="rounded-xl border border-border bg-surface p-2 sm:p-6">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted mb-4">Still have questions?</p>
          <Link
            href="/about"
            className="text-electric hover:underline font-medium"
          >
            Learn more about The Last 100
          </Link>
        </div>
      </div>
    </div>
  );
}
