import React from 'react';

class About extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            highschool: ['HTML', 'CSS', 'JavaScript', 'JSON', 'PHP', 'Python', 'SQL'],
            university: ['HTML', 'CSS', 'JSX', 'Java', 'C#', 'XML', 'JSON', 'SQLite', 'JavaScript', 'Python']
        };
    }


    render() {
        return (
            <section className="about">
                <div id="about-logo">
                    <div className="in-header">
                        <div className="in-first">
                            <div className="fixhe one"><div className="in-he"></div></div>
                            <div className="fixhe two"><div className="in-he"></div></div>
                            <div className="fixhe three"><div className="in-he"></div></div>
                            <div className="fixhe four"><div className="in-he"></div></div>
                        </div>
                        <div className="im-header"></div>
                        <div className="in-second">
                            <div className="hea-tit xavier">Xavier</div>
                            <div className="hea-tit ray">Ray</div>
                            <div className="lower-tit">A blurb about <b>Me</b> ////////////</div>
                        </div>
                    </div>
                </div>
                <p>
                    Hi my name is Xavier, I have been learning to code since I was seven years old. Back then I was learning from Scratch, using block coding to develop my skills, which then lead into highschool where I learnt multiple different coding languages.
                    These languages helped me in my journey into becoming a programmer. Why I loved programming so much was because I loved creating stuff; I loved making games, websites and apps. Which is why I am also an artist.
                    I love pen to paper type of art, but have also learnt to create online art. I specialise in portraits as capturing the face is such an interesting concept to me; there is so much within the persons face that I find people miss.
                    Coding now in university has been an incredibly fun and fruitful journey. In this I secured a job at SAP learning different jobs within the work place; It has been difficult as I learnt to be out of my comfort zone with some rotations being more difficult than others.
                    These rotations would last 6 months over 2 years so I jumped between 4 different teams during my time. During my time at university I have learnt how to create and deal with AI. At work I learnt how to create and use AI in a professional manner and university how to navigate and create AI.
                    I also have learnt to code in a professional manner with Object Oriented Programming (OOP), which is a standard that applies to all coding styles and practices. Below is the coding languages that I have learnt during my university studies:
                
                    {this.state.university.map((skill, i) => (
                        <li key={i}>{skill}</li>
                    ))}
                </p>

                
            </section>
            
        );
        
    }
}

export default About;   