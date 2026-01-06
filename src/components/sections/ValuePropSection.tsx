import React from 'react';
import { MagicCard } from '../magicui/magic-card';
import { CheckCircle, Shield, Users } from 'lucide-react';

const valueProps = [
    {
        icon: Users,
        title: "Collaborative Partnership",
        description: "We work with you, not for you. Your insights are crucial to our shared success, ensuring the final product is truly your vision.",
    },
    {
        icon: Shield,
        title: "You Own Your IP",
        description: "Your intellectual property is yours. Period. We provide the development expertise, you retain full ownership of your creation.",
    },
    {
        icon: CheckCircle,
        title: "Transparent Process",
        description: "No black boxes. We maintain clear, honest communication throughout the entire development lifecycle.",
    }
];

const ValuePropSection = () => {
    return (
        <section id="about" className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold tracking-tighter text-white">The NewSharpe Advantage</h2>
                    <p className="mt-4 text-lg text-slate-400">Why the brightest minds choose to build with us.</p>
                </div>
                <div
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    {valueProps.map((prop, index) => (
                        <MagicCard
                            key={index}
                            className="flex flex-col items-center text-center p-8 cursor-pointer overflow-hidden bg-[radial-gradient(var(--mask-size)_at_var(--mouse-x)_var(--mouse-y),#262626,transparent)] shadow-2xl focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-4 focus-visible:ring-offset-black"
                            aria-label={prop.title}
                        >
                            <prop.icon className="w-16 h-16 mb-6 text-slate-300" aria-hidden="true" />
                            <h3 className="text-2xl font-bold text-white mb-4">{prop.title}</h3>
                            <p className="text-slate-400">{prop.description}</p>
                            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_farthest-side_at_var(--mouse-x)_var(--mouse-y),_var(--gradient-color),transparent)]" />
                        </MagicCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ValuePropSection;
