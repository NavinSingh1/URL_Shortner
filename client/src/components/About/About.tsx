import * as React from "react";

import MernStack from '../../assets/mernstack.png'
import Html from '../../assets/Html.png'
import Css from '../../assets/CSS.png'
import Javascript from '../../assets/JS.png'
import ReactLogo from '../../assets/React.png'
import ReduxLogo from '../../assets/Redux.png'
import Tailwind from '../../assets/Tailwind Css.png'
import Bootstrap from '../../assets/Bootstrap.png'
import NodeLogo from '../../assets/NodeLogo.png'
import Mongodb from '../../assets/mongodb.svg'
import Express from '../../assets/Express.png'
import ShadCn from '../../assets/ShadCn.png'
import TypeScript from '../../assets/TypeScript.png'
import My_SQL from '../../assets/My-Sql.png'

const skills = [
    { src: Html, name: "HTML" },
    { src: Css, name: "CSS" },
    { src: Javascript, name: "JavaScript" },
    { src: ReactLogo, name: "React", rounded: true },
    { src: ReduxLogo, name: "Redux" },
    { src: Tailwind, name: "Tailwind CSS", rounded: true },
    { src: Bootstrap, name: "Bootstrap" },
    { src: NodeLogo, name: "Node.js" },
    { src: Mongodb, name: "MongoDB" },
    { src: Express, name: "Express.js" },
    { src: ShadCn, name: "Shadcn UI" },
    { src: TypeScript, name: "TypeScript" },
    { src: My_SQL, name: "MySQL" },
];

const About: React.FunctionComponent = () => {
    return (
        <div className="bg-[#f8fafc] min-h-screen">
            {/* Hero */}
            <section className="relative bg-[#0f172a] text-white overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl" />
                    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl" />
                </div>
                <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                    <p className="text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-3">About Me</p>
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                        Hi, I'm <span className="gradient-text">Navin Singh</span>
                    </h1>
                    <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
                        A Full-Stack Developer with expertise in web development, SEO, and the MERN stack.
                    </p>
                </div>
            </section>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Journey & Skills Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {/* Journey */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">My Journey</h3>
                        <p className="text-gray-600 leading-relaxed">
                            I started my journey in web development with a passion for creating intuitive and scalable applications. With proficiency in the MERN stack (MongoDB, Express.js, React, and Node.js), I have built many frontend as well as backend projects. My projects demonstrate my ability to integrate powerful backend solutions with sleek, user-friendly frontend designs.
                        </p>
                        <img src={MernStack} alt="MERN Stack" className="mt-6 rounded-lg w-48" />
                    </div>

                    {/* Skills */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Skills & Expertise</h3>
                        <div className="flex flex-wrap gap-3">
                            {skills.map((skill) => (
                                <div
                                    key={skill.name}
                                    className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl hover:border-indigo-300 hover:bg-indigo-50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
                                >
                                    <img
                                        src={skill.src}
                                        alt={skill.name}
                                        className={`w-8 h-8 object-contain ${skill.rounded ? 'rounded-full' : ''}`}
                                    />
                                    <span className="text-sm font-medium text-gray-700 group-hover:text-indigo-600 transition-colors duration-200">
                                        {skill.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* More About Me */}
                <div className="mt-10 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">More About Me</h3>
                    <div className="text-gray-600 leading-relaxed space-y-4">
                        <p>
                            I am always energetic and eager to learn new techniques, staying up-to-date with the latest technology trends. I am also a quick learner, able to adapt to new technologies and programming languages swiftly.
                        </p>
                        <p>
                            My ongoing studies in Computer Science provide me with a robust foundation in programming and a deep understanding of the technical aspects of web development.
                        </p>
                        <p>
                            I am currently seeking opportunities to collaborate with a team of talented developers to create innovative and user-friendly products.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
