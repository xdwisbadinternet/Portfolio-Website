import React from 'react';

class About extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            skills: ['Javascript', 'React', 'Node.js', 'Python' ]
        };
    }

    render(){
        return (
            <section className="about">
                <h2> About Me</h2>
                <p> Short bio goes here.</p>
                <h3> Skills </h3>
                <ul>
                    {this.state.skills.map((skill, i) => (
                        <li key={i}>{skill}</li>
                    ))}
                </ul>
            </section>
        )
    }
}

export default About;