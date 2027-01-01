import SkillsBox from '../../UI/SkillsBox/SkillsBox';
import TextBox from '@/components/UI/TextBox/TextBox';
import styles from './Skills.module.css';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import {
	frontendSkills,
	backendSkills,
	generalSkills,
	learningSkills,
} from './SkillsMetadata';

export default function Skills() {
	const sectionRef = useRef(null);
	const isInView = useInView(sectionRef, {
		once: false,
		amount: 0.75,
	});

	return (
		<div ref={sectionRef} className={`${styles['skills-page-container']}`}>
			<TextBox
				styles={{
					width: '100%',
					maxWidth: '1000px',
					display: 'flex',
					gap: '0px',
					flexDirection: 'column',
					padding: '0px',
				}}
				className={styles['text-box']}
				opacity={0.25}
				delay='0.3'
			>
				<h2
					style={{
						padding: 'clamp(8px, 2vh, 16px) 0 0 clamp(24px, 2vw, 32px)',
					}}
				>
					Skills
				</h2>
				<div
					style={{
						overflowY: 'auto',
						scrollBehavior: 'smooth',
						scrollbarColor: 'rgba(var(--secondary-rgb), 0.3) transparent',
						scrollbarWidth: 'thin',
						mask: `linear-gradient(
							to bottom,
							transparent 0%,
							rgb(0, 0, 0) clamp(5%, 1vh, 8%),
							rgb(0, 0, 0) clamp(92%, 3vh, 95%),
							transparent 100%
						)`,
						padding:
							'clamp(8px, 1vh, 24px) clamp(24px, 2vw, 32px) clamp(8px, 1vh, 24px) clamp(24px, 2vw, 32px)',
						margin: '0 clamp(8px, 2vw, 16px) clamp(8px, 1vh, 16px) 0',
					}}
				>
					<p style={{ textIndent: '1em' }}>
						Over time, I’ve built up a skill set that lets me move fluidly
						between design and engineering, striving to be a jack of all trades
						across the development stack.
					</p>
					<p style={{ textIndent: '1em', marginTop: '1em' }}>
						On the frontend, I enjoy working with
						React and animation libraries to create interfaces that feel alive,
						while focusing on building APIs and managing data flow with backend
						frameworks. C++ and Python have given me a strong foundation for
						tackling complex problems, while leveraging creative tools like Spline3D and
						emerging AI frameworks to expand the possibilities of a project.
					</p>
				</div>
			</TextBox>
			<div className={`${styles['skills-showcase']}`}>
				<SkillsBox
					title='Frontend'
					logos={frontendSkills}
					delay='0.3'
					isInView={isInView}
				/>
				<SkillsBox
					title='Backend'
					logos={backendSkills}
					delay='0.45'
					isInView={isInView}
				/>
				<SkillsBox
					title='General'
					logos={generalSkills}
					delay='0.6'
					isInView={isInView}
				/>
				{/* <SkillsBox
					title='Soon...'
					logos={learningSkills}
					delay='0.75'
					isInView={isInView}
				/> */}
			</div>
		</div>
	);
}
