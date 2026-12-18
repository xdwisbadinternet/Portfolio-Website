import React from 'react';

class About extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            highschool: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Python', 'SQL']
        };
    }

    render(){
        return (
            <section className="about">
                <h2> About Me</h2>
                <p> Hi my name is Xavier, I have been learning to code since I was seven years old. Back then I was learning from Scratch, using block coding to develop my skills, which then lead into highschool where I learnt multiple different coding languages:</p>
                <ul>
                    {this.state.highschool.map((skill, i) => (
                        <li key={i}>{skill}</li>
                    ))}
                </ul>
                <p> These languages helped me in my journey into becoming a programmer. Why I loved programming so much was because I loved creating stuff; I loved making games, websites and apps. Which is why I am also an artist. I love pen to paper type of art, but have also learnt to create online art. I specialise in portraits as capturing the face is such an interesting concept to me; there is so much within the persons face that I find people miss. </p>
            </section>
        )
    }
}

export default About;