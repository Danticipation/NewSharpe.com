import React from 'react';
import { WordRotate } from '../magicui/word-rotate';
import { ArrowRight } from 'lucide-react';

const AudienceSection = () => {
    return (
        <section className="py-20 bg-black">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white">
                    <span className="inline-flex items-baseline">
                        <span>Built for the Dreamers, the Thinkers, and the{" "}</span>
                        <WordRotate
                            className="text-slate-400"
                            words={["Innovators.", "Inventors.", "Visionaries."]}
                        />
                    </span>
                </h2>
                <p className="mt-6 text-lg max-w-3xl mx-auto text-slate-400">
                    Whether you're a solo inventor with a groundbreaking idea, a startup aiming to disrupt an industry, or a free mind looking to create something new, our team is your dedicated partner in bringing that concept to fruition.
                </p>
                <div className="mt-8">
                    <a href="#contact" aria-label="See if we're a good fit - Contact Us" className="inline-flex items-center text-lg font-medium text-white group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black rounded-lg">
                        See if we're a good fit
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default AudienceSection;
