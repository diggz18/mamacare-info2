// app/features/page.tsx
import Image from "next/image";
import StaggerText from "@/components/stagger-text";

const BRAND_GREEN = "#1A7A4A";

// 3D studio-rendered feature icons in /public/assets/images.
const ILLUSTRATED_FEATURES = [
    {
        title: "Track Your Pregnancy",
        description: "Monitor your baby's growth, milestones, and weekly health.",
        image: "/assets/images/track-pregnancy.png",
    },
    {
        title: "Smart & Voice Reminders",
        description: "Get medication and appointment alerts with voice reminders in English, Pidgin, Yoruba, Hausa, and Igbo.",
        image: "/assets/images/smart-reminders.png",
    },
    {
        title: "Learn & Prepare",
        description: "Access expert articles, guides, and audio lessons for every trimester.",
        image: "/assets/images/learn-prepare.png",
    },
    {
        title: "Mama AI Support",
        description: "Ask Mama AI questions anytime—by text, voice, or photo—and get clear guidance.",
        image: "/assets/images/ai-support.png",
    },
    {
        title: "Expert Consultations",
        description: "Chat privately with verified midwives, doctors, and maternal specialists.",
        image: "/assets/images/expert-consultations.png",
    },
    {
        title: "Postpartum & Newborn Care",
        description: "Track baby's growth, measurements, and vaccination schedules after birth.",
        image: "/assets/images/postpartum-care.png",
    },
    {
        title: "Daily Log",
        description: "Record symptoms, vitals, meals, and daily wellness check-ins in seconds.",
        image: "/assets/images/daily-log.png",
    },
    {
        title: "Nutrition Guidance",
        description: "Get practical, healthy meal tips tailored for you and your baby.",
        image: "/assets/images/nutrition-guidance.svg",
    },
    {
        title: "Community, Groups & Polls",
        description: "Connect with mothers near you, join group chats, vote in polls, and share.",
        image: "/assets/images/community.png",
    },
    {
        title: "Appointments",
        description: "Keep track of antenatal and clinic visits so you never miss a checkup.",
        image: "/assets/images/appointments.svg",
    },
    {
        title: "Mental Wellbeing",
        description: "Check in on your mood and get gentle support for emotional wellbeing.",
        image: "/assets/images/mental-wellbeing.svg",
    },
    {
        title: "Pregnancy Journal",
        description: "Save private memories, bump photos, and milestones along your journey.",
        image: "/assets/images/pregnancy-journal.svg",
    },
    {
        title: "Walk & Step Tracker",
        description: "Track gentle daily walks and step goals designed for pregnancy.",
        image: "/assets/images/walk-tracker.svg",
    },
    {
        title: "Weekly Summaries",
        description: "Review your weekly pregnancy progress, logs, and health highlights at a glance.",
        image: "/assets/images/weekly-summaries.svg",
    },
];

export default function FeaturesPage() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-xl text-center">
                <StaggerText
                    as="h1"
                    text="Everything You Need, All in One Place"
                    className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl"
                />
                <p className="mt-3 text-sm text-gray-600">
                    MamaCare brings together the tools and support you need for a
                    healthy and happy pregnancy—from first trimester to newborn care.
                </p>
            </div>

            {/* 3D feature grid */}
            <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {ILLUSTRATED_FEATURES.map((feature) => (
                    <div key={feature.title} className="flex flex-col items-center text-center">
                        <div className="relative h-24 w-24">
                            <Image
                                src={feature.image}
                                alt={feature.title}
                                fill
                                className="object-contain"
                            />
                        </div>
                        <h3
                            className="mt-3 text-sm font-bold"
                            style={{ color: BRAND_GREEN }}
                        >
                            {feature.title}
                        </h3>
                        <p className="mt-1 max-w-xs text-xs leading-relaxed text-gray-600">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
