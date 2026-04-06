import { gsap } from "gsap/gsap-core"

interface Skill {
    skill: String
}

export function Skillset({ skill }: Skill) {
    return (
        <div className="text-white">
            <div className="text-2xl">
                <p>{skill}</p>
            </div>
        </div>
    )
}