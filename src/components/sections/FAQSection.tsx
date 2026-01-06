import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../shadcnui/accordion';

const faqs = [
    {
        question: "What kind of ideas do you work with?",
        answer: "We work with a wide range of ideas, from consumer mobile apps to complex enterprise software. If it involves software and a clear vision, we're interested. The best way to know for sure is to get in touch with us."
    },
    {
        question: "Who owns the intellectual property?",
        answer: "You do. 100%. Our role is to be your development partner. The code, the design, and the final product belong entirely to you and your company."
    },
    {
        question: "What does the development process look like?",
        answer: "Our process is collaborative and transparent. It typically involves discovery, strategy, design, development, testing, and launch. We use agile methodologies to adapt to changes and provide regular updates."
    },
    {
        question: "How much does it cost to build an application?",
        answer: "The cost varies greatly depending on the complexity, features, and scope of the project. After our initial discovery call, we can provide a detailed proposal with a clear cost breakdown."
    },
    {
        question: "How long will it take to develop my idea?",
        answer: "Timelines depend on the project's scope. A simple prototype might take a few weeks, while a full-featured application could take several months. We establish a clear timeline during the planning phase."
    }
];

const FAQSection = () => {
    return (
        <section className="py-20 bg-gray-950">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold tracking-tighter text-white">Frequently Asked Questions</h2>
                    <p className="mt-4 text-lg text-slate-400">Quick answers to common questions. For anything else, please contact us.</p>
                </div>
                <Accordion type="single" collapsible className="w-full" aria-label="Frequently Asked Questions">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                            <AccordionTrigger className="text-lg text-left text-slate-100 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black">{faq.question}</AccordionTrigger>
                            <AccordionContent className="text-slate-400">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
};

export default FAQSection;
