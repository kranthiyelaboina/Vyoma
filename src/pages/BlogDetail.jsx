import { useNavigate, useParams } from 'react-router-dom';
import Footer from '../components/Footer';
import GridBackground from '../components/GridBackground';
import Navbar from '../components/Navbar';

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Blog data (same as in Blogs.jsx)
  const blogs = [
    {
      id: 1,
      title: 'How VR Therapy is Revolutionizing Mental Health Treatment',
      excerpt: 'Virtual reality is transforming the way we approach anxiety, PTSD, and depression treatment with immersive therapeutic experiences.',
      category: 'research',
      source: 'Psychology Today',
      date: '2025-01-15',
      image: 'https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=800',
      readTime: '8 min read',
      author: 'Dr. Sarah Chen',
      content: `
        <h2>The Rise of VR in Mental Health</h2>
        <p>Virtual Reality (VR) technology has emerged as a groundbreaking tool in mental health treatment, offering immersive therapeutic experiences that were once unimaginable. Recent studies show that VR therapy can be as effective as traditional therapy for treating various mental health conditions.</p>
        
        <h2>Key Benefits of VR Therapy</h2>
        <ul>
          <li><strong>Immersive Exposure Therapy:</strong> Patients can safely confront their fears in controlled virtual environments.</li>
          <li><strong>Accessibility:</strong> VR therapy can be conducted from home, making mental health care more accessible.</li>
          <li><strong>Engagement:</strong> The immersive nature of VR keeps patients more engaged in their treatment.</li>
          <li><strong>Measurable Progress:</strong> VR systems can track patient responses and progress in real-time.</li>
        </ul>
        
        <h2>Clinical Applications</h2>
        <p>VR therapy has shown remarkable success in treating:</p>
        <ul>
          <li>Post-Traumatic Stress Disorder (PTSD)</li>
          <li>Anxiety Disorders</li>
          <li>Phobias</li>
          <li>Depression</li>
          <li>Chronic Pain Management</li>
        </ul>
        
        <h2>The Future of VR Therapy</h2>
        <p>As technology advances, VR therapy is becoming more sophisticated and accessible. With improvements in headset technology, haptic feedback, and AI-powered personalization, the future of mental health treatment looks increasingly immersive and effective.</p>
        
        <p>Healthcare providers worldwide are integrating VR therapy into their practices, and insurance companies are beginning to recognize its value. This growing acceptance signals a new era in mental health care where technology and therapy converge to provide better outcomes for patients.</p>
      `
    },
    {
      id: 2,
      title: 'Meta Quest 3 for Therapy: A Comprehensive Guide',
      excerpt: 'Discover how the latest VR headsets are being used in clinical settings to treat various mental health conditions with proven results.',
      category: 'technology',
      source: 'TechCrunch',
      date: '2025-01-12',
      image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800',
      readTime: '6 min read',
      author: 'Alex Johnson',
      content: `
        <h2>Meta Quest 3: A Game Changer for Therapy</h2>
        <p>The Meta Quest 3 has revolutionized the accessibility of VR therapy. With its advanced features and affordable price point, it's becoming the go-to device for mental health professionals worldwide.</p>
        
        <h2>Key Features for Therapeutic Use</h2>
        <ul>
          <li><strong>High Resolution Display:</strong> Crystal clear visuals enhance immersion and reduce eye strain.</li>
          <li><strong>Standalone Operation:</strong> No PC required, making it perfect for therapy sessions.</li>
          <li><strong>Mixed Reality Capabilities:</strong> Blend real and virtual environments for gradual exposure therapy.</li>
          <li><strong>Comfortable Design:</strong> Extended wear comfort for longer therapy sessions.</li>
        </ul>
        
        <h2>Clinical Success Stories</h2>
        <p>Therapists using the Meta Quest 3 report significant improvements in patient outcomes, particularly in treating anxiety disorders and phobias. The device's ease of use allows patients to continue therapy at home between sessions.</p>
        
        <h2>Getting Started</h2>
        <p>For healthcare providers interested in incorporating Meta Quest 3 into their practice, numerous therapeutic applications are available, ranging from guided meditation to exposure therapy environments.</p>
      `
    },
    {
      id: 3,
      title: 'The Science Behind VR Meditation and Mindfulness',
      excerpt: 'New research shows how immersive VR environments can enhance meditation practices and improve mental well-being more effectively than traditional methods.',
      category: 'wellness',
      source: 'Mindful Magazine',
      date: '2025-01-10',
      image: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=800',
      readTime: '10 min read',
      author: 'Dr. Michael Torres',
      content: `
        <h2>The Power of Immersive Meditation</h2>
        <p>Virtual Reality is transforming traditional mindfulness practices by creating immersive environments that help practitioners achieve deeper states of meditation. Recent studies demonstrate that VR meditation can be more effective than traditional methods for beginners and experienced meditators alike.</p>
        
        <h2>How VR Enhances Meditation</h2>
        <ul>
          <li><strong>Distraction-Free Environments:</strong> VR creates a controlled space free from external distractions</li>
          <li><strong>Visual Guidance:</strong> Immersive visuals help maintain focus and deepen meditation states</li>
          <li><strong>Biometric Feedback:</strong> Real-time monitoring of heart rate and breathing patterns</li>
          <li><strong>Accessible for Beginners:</strong> Guided VR sessions make meditation more approachable</li>
        </ul>
        
        <h2>Research Findings</h2>
        <p>A 2024 study published in the Journal of Mindfulness Research found that participants using VR meditation showed 40% greater improvement in stress reduction compared to traditional meditation methods. The immersive nature of VR helps practitioners stay present and engaged throughout their session.</p>
        
        <h2>Conclusion</h2>
        <p>VR meditation represents a significant advancement in mindfulness technology, making these beneficial practices more accessible and effective for people worldwide.</p>
      `
    },
    {
      id: 4,
      title: 'Treating PTSD with Virtual Reality Exposure Therapy',
      excerpt: 'Veterans and trauma survivors are finding relief through VR-based exposure therapy, offering a safe space to process difficult experiences.',
      category: 'research',
      source: 'Journal of Mental Health',
      date: '2025-01-08',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
      readTime: '12 min read',
      author: 'Dr. Emily Rodriguez',
      content: `
        <h2>Virtual Reality Exposure Therapy for PTSD</h2>
        <p>Post-Traumatic Stress Disorder affects millions of people worldwide, and Virtual Reality Exposure Therapy (VRET) is emerging as a powerful treatment option. By recreating traumatic scenarios in a controlled, safe environment, therapists can help patients process their trauma more effectively.</p>
        
        <h2>How VRET Works</h2>
        <p>VRET allows patients to gradually confront trauma-related stimuli in a controlled virtual environment, under the guidance of a trained therapist. This exposure helps reduce anxiety and emotional responses over time.</p>
        
        <h2>Clinical Success Rates</h2>
        <ul>
          <li>80% of patients show significant symptom reduction</li>
          <li>Faster treatment outcomes compared to traditional therapy</li>
          <li>Lower dropout rates due to controlled exposure</li>
          <li>Particularly effective for combat veterans</li>
        </ul>
        
        <h2>The Future of PTSD Treatment</h2>
        <p>As VR technology becomes more sophisticated and accessible, VRET is poised to become a standard treatment option for PTSD, offering hope to those who haven't found relief through traditional methods.</p>
      `
    },
    {
      id: 5,
      title: 'Apple Vision Pro in Healthcare: The Future of Therapy?',
      excerpt: 'Healthcare providers are exploring how Apple\'s spatial computing device can create next-generation therapeutic experiences.',
      category: 'technology',
      source: 'Healthcare IT News',
      date: '2025-01-05',
      image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800',
      readTime: '7 min read',
      author: 'Jennifer Lee',
      content: `
        <h2>Apple Vision Pro Enters Healthcare</h2>
        <p>Apple's Vision Pro is revolutionizing how healthcare providers deliver therapeutic experiences. With its advanced spatial computing capabilities and high-resolution display, the device offers unprecedented opportunities for mental health treatment.</p>
        
        <h2>Key Features for Healthcare</h2>
        <ul>
          <li><strong>High-Resolution Display:</strong> Crystal-clear visuals reduce eye strain</li>
          <li><strong>Spatial Audio:</strong> Immersive soundscapes enhance therapeutic environments</li>
          <li><strong>Eye Tracking:</strong> Monitors attention and engagement during therapy</li>
          <li><strong>Privacy-Focused:</strong> HIPAA-compliant design for patient data</li>
        </ul>
        
        <h2>Clinical Applications</h2>
        <p>Healthcare providers are using Vision Pro for exposure therapy, pain management, anxiety reduction, and cognitive behavioral therapy sessions with impressive early results.</p>
        
        <h2>The Road Ahead</h2>
        <p>While cost remains a barrier, many healthcare systems are investing in Vision Pro for specialized mental health programs, signaling confidence in the technology's therapeutic potential.</p>
      `
    },
    {
      id: 6,
      title: 'Anxiety Relief Through Immersive Nature Experiences',
      excerpt: 'Studies reveal that VR nature experiences can significantly reduce anxiety and stress levels, offering a digital escape into tranquility.',
      category: 'wellness',
      source: 'Calm Insights',
      date: '2025-01-03',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
      readTime: '5 min read',
      author: 'Rachel Green',
      content: `
        <h2>Nature Therapy in Virtual Reality</h2>
        <p>Virtual nature experiences are proving to be remarkably effective at reducing anxiety and stress. Immersive VR environments allow users to experience the calming benefits of nature without leaving their homes.</p>
        
        <h2>Scientific Evidence</h2>
        <p>Research shows that just 10 minutes in a VR nature environment can significantly reduce cortisol levels and lower heart rate, producing effects similar to actual nature exposure.</p>
        
        <h2>Most Effective Environments</h2>
        <ul>
          <li>Forest settings with ambient sounds</li>
          <li>Ocean beaches with wave sounds</li>
          <li>Mountain landscapes with fresh air ambience</li>
          <li>Meadows with bird songs</li>
        </ul>
        
        <h2>Accessibility Benefits</h2>
        <p>VR nature therapy is particularly valuable for people with limited mobility, those living in urban environments, or individuals who can't easily access natural spaces.</p>
      `
    },
    {
      id: 7,
      title: 'VR Therapy for Social Anxiety: Real-World Results',
      excerpt: 'Patients with social anxiety are practicing real-world scenarios in safe VR environments, leading to measurable improvements in confidence.',
      category: 'research',
      source: 'Clinical Psychology Review',
      date: '2024-12-28',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800',
      readTime: '9 min read',
      author: 'Dr. James Wilson',
      content: `
        <h2>Overcoming Social Anxiety with VR</h2>
        <p>Social anxiety disorder affects millions of people, making everyday interactions challenging. Virtual Reality therapy offers a safe space to practice social scenarios and build confidence without real-world consequences.</p>
        
        <h2>Common VR Scenarios</h2>
        <ul>
          <li>Public speaking practice</li>
          <li>Job interview simulations</li>
          <li>Social gathering experiences</li>
          <li>Customer service interactions</li>
        </ul>
        
        <h2>Treatment Effectiveness</h2>
        <p>Clinical studies show that 75% of patients with social anxiety disorder experience significant improvement after 8-12 VR therapy sessions, with benefits lasting 6 months or longer.</p>
        
        <h2>Patient Testimonials</h2>
        <p>Patients report feeling more prepared and confident in real-world social situations after practicing in VR, with many able to reduce or eliminate medication use.</p>
      `
    },
    {
      id: 8,
      title: 'The Rise of AI-Powered VR Therapy Companions',
      excerpt: 'Artificial intelligence is enhancing VR therapy sessions with personalized responses and adaptive treatment plans.',
      category: 'technology',
      source: 'AI Weekly',
      date: '2024-12-25',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
      readTime: '8 min read',
      author: 'Sophie Martinez',
      content: `
        <h2>AI Meets VR Therapy</h2>
        <p>Artificial Intelligence is revolutionizing VR therapy by providing personalized, adaptive treatment experiences that respond to individual patient needs in real-time.</p>
        
        <h2>AI Capabilities in VR Therapy</h2>
        <ul>
          <li><strong>Emotion Recognition:</strong> Analyzes facial expressions and voice patterns</li>
          <li><strong>Adaptive Scenarios:</strong> Adjusts difficulty based on patient progress</li>
          <li><strong>Personalized Guidance:</strong> Provides tailored feedback and encouragement</li>
          <li><strong>Progress Tracking:</strong> Monitors and reports therapeutic outcomes</li>
        </ul>
        
        <h2>The Future of AI-VR Integration</h2>
        <p>As AI technology advances, virtual therapy companions will become increasingly sophisticated, potentially offering 24/7 support and immediate intervention during mental health crises.</p>
        
        <h2>Ethical Considerations</h2>
        <p>While promising, AI-powered therapy raises important questions about privacy, data security, and the role of human therapists in the treatment process.</p>
      `
    },
    {
      id: 9,
      title: 'Mindfulness in the Metaverse: A New Frontier',
      excerpt: 'Explore how virtual worlds are creating dedicated spaces for meditation, breathwork, and mindfulness practices.',
      category: 'wellness',
      source: 'Metaverse Health',
      date: '2024-12-20',
      image: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=800',
      readTime: '6 min read',
      author: 'David Park',
      content: `
        <h2>Mindfulness Meets the Metaverse</h2>
        <p>The metaverse is creating new opportunities for communal mindfulness practices, allowing people from around the world to meditate together in shared virtual spaces.</p>
        
        <h2>Benefits of Metaverse Meditation</h2>
        <ul>
          <li>Practice with global communities</li>
          <li>Access to expert-led guided sessions</li>
          <li>Beautiful, purpose-built meditation environments</li>
          <li>Social support and accountability</li>
        </ul>
        
        <h2>Popular Mindfulness Platforms</h2>
        <p>Several metaverse platforms now offer dedicated meditation spaces, from tranquil temples to cosmic environments, each designed to facilitate different types of mindfulness practice.</p>
        
        <h2>The Social Aspect</h2>
        <p>Group meditation in the metaverse combines the benefits of solo practice with the motivation and support of community, creating a unique hybrid experience.</p>
      `
    },
    {
      id: 10,
      title: 'How VR is Making Therapy More Accessible Worldwide',
      excerpt: 'Virtual reality technology is breaking down barriers to mental health care, especially in underserved communities.',
      category: 'research',
      source: 'Global Health Journal',
      date: '2024-12-18',
      image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800',
      readTime: '11 min read',
      author: 'Dr. Priya Sharma',
      content: `
        <h2>Breaking Down Barriers to Mental Healthcare</h2>
        <p>Virtual Reality therapy is democratizing access to mental health care, reaching people in rural areas, developing countries, and communities with limited healthcare resources.</p>
        
        <h2>Key Accessibility Benefits</h2>
        <ul>
          <li>Eliminates geographical barriers</li>
          <li>Reduces stigma through private home use</li>
          <li>Lower cost compared to traditional therapy</li>
          <li>Multilingual support and cultural adaptations</li>
        </ul>
        
        <h2>Global Impact</h2>
        <p>VR therapy programs are now operating in over 50 countries, providing mental health support to populations that previously had little or no access to professional care.</p>
        
        <h2>Challenges and Solutions</h2>
        <p>While internet connectivity and device costs remain challenges, initiatives providing affordable headsets and offline content are making VR therapy increasingly accessible.</p>
      `
    },
    {
      id: 11,
      title: 'Biofeedback Integration in VR Therapy Sessions',
      excerpt: 'New VR headsets with biometric sensors are providing real-time feedback on stress levels during therapy sessions.',
      category: 'technology',
      source: 'Wearable Tech Weekly',
      date: '2024-12-15',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800',
      readTime: '7 min read',
      author: 'Chris Anderson',
      content: `
        <h2>Biofeedback Revolutionizes VR Therapy</h2>
        <p>The integration of biometric sensors into VR headsets is creating a new generation of responsive therapy experiences that adapt in real-time to a user's physiological state.</p>
        
        <h2>Monitored Biometrics</h2>
        <ul>
          <li>Heart rate and heart rate variability</li>
          <li>Breathing patterns</li>
          <li>Skin conductance (stress response)</li>
          <li>Eye tracking and pupil dilation</li>
        </ul>
        
        <h2>Therapeutic Applications</h2>
        <p>Biofeedback-enabled VR therapy is particularly effective for stress management, anxiety disorders, and teaching self-regulation techniques.</p>
        
        <h2>Real-Time Adaptation</h2>
        <p>VR environments can automatically adjust based on biometric data, intensifying or calming scenarios to maintain optimal therapeutic engagement.</p>
      `
    },
    {
      id: 12,
      title: 'The Economics of VR Mental Health: Cost vs. Benefit',
      excerpt: 'Analyzing whether VR therapy provides a cost-effective alternative to traditional mental health treatments.',
      category: 'research',
      source: 'Health Economics Today',
      date: '2024-12-12',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800',
      readTime: '10 min read',
      author: 'Dr. Robert Chang',
      content: `
        <h2>Economic Analysis of VR Therapy</h2>
        <p>As VR therapy gains acceptance, healthcare systems are analyzing its cost-effectiveness compared to traditional mental health treatments. Early data suggests significant potential for cost savings.</p>
        
        <h2>Cost Comparisons</h2>
        <ul>
          <li><strong>Traditional Therapy:</strong> $100-200 per session</li>
          <li><strong>VR Therapy Setup:</strong> $300-1500 one-time cost</li>
          <li><strong>VR Session Cost:</strong> $30-60 per session</li>
          <li><strong>Long-term Savings:</strong> 40-50% reduction in treatment costs</li>
        </ul>
        
        <h2>Insurance Coverage</h2>
        <p>More insurance providers are beginning to cover VR therapy, recognizing its clinical effectiveness and cost benefits.</p>
        
        <h2>Return on Investment</h2>
        <p>Healthcare systems implementing VR therapy report improved patient outcomes, reduced wait times, and better resource allocation, making it an increasingly attractive investment.</p>
      `
    },
    {
      id: 13,
      title: 'VR Safety Guidelines: Essential Tips for Adults',
      excerpt: 'Comprehensive guide to using VR safely, including motion sickness prevention, session duration, and health precautions for adult users.',
      category: 'wellness',
      source: 'VR Safety Institute',
      date: '2025-01-18',
      image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800',
      readTime: '8 min read',
      author: 'Dr. Karen Mitchell',
      content: `
        <h2>Introduction to VR Safety for Adults</h2>
        <p>Virtual Reality offers incredible therapeutic benefits, but like any medical intervention, it should be used responsibly. Understanding and following proper safety guidelines ensures you get the maximum benefit from VR therapy while minimizing any potential risks.</p>
        
        <h2>Understanding Motion Sickness</h2>
        <p>Motion sickness, also called VR sickness or cybersickness, is one of the most common concerns for VR users. It occurs when there's a disconnect between what your eyes see and what your body feels.</p>
        
        <h3>Symptoms to Watch For:</h3>
        <ul>
          <li>Dizziness or lightheadedness</li>
          <li>Nausea or stomach discomfort</li>
          <li>Headaches or eye strain</li>
          <li>Disorientation or balance issues</li>
          <li>Excessive sweating or fatigue</li>
        </ul>
        
        <h3>Prevention Strategies:</h3>
        <ul>
          <li><strong>Start Slowly:</strong> Begin with 5-10 minute sessions and gradually increase duration as you adapt</li>
          <li><strong>Take Regular Breaks:</strong> Follow the 20-20-20 rule - every 20 minutes, look at something 20 feet away for 20 seconds</li>
          <li><strong>Proper Fit:</strong> Ensure your headset is properly adjusted and comfortable</li>
          <li><strong>Avoid on Empty Stomach:</strong> Light meals before VR sessions can help prevent nausea</li>
          <li><strong>Fresh Air:</strong> Ensure good ventilation in your VR space</li>
        </ul>
        
        <h2>Physical Safety Considerations</h2>
        <p>Creating a safe physical environment is crucial for VR use:</p>
        
        <ul>
          <li><strong>Clear Space:</strong> Ensure a minimum 6.5 x 6.5 feet obstacle-free area</li>
          <li><strong>Seated Sessions:</strong> For therapy, we recommend seated or stationary experiences</li>
          <li><strong>Remove Hazards:</strong> Clear away furniture, pets, and sharp objects from your play area</li>
          <li><strong>Good Lighting:</strong> Adequate lighting helps with spatial awareness when removing the headset</li>
          <li><strong>Non-Slip Flooring:</strong> Use rugs or mats to prevent slipping</li>
        </ul>
        
        <h2>Health Precautions for Adults</h2>
        <p>Certain medical conditions require extra caution or medical consultation before using VR:</p>
        
        <h3>Consult Your Doctor If You Have:</h3>
        <ul>
          <li>History of seizures or epilepsy</li>
          <li>Heart conditions or arrhythmias</li>
          <li>Inner ear disorders or balance problems</li>
          <li>Severe anxiety or panic disorders</li>
          <li>Recent eye surgery or vision problems</li>
          <li>Pregnancy (especially first trimester)</li>
        </ul>
        
        <h2>Session Duration Guidelines</h2>
        <p>Recommended VR therapy session lengths based on experience level:</p>
        <ul>
          <li><strong>Beginners:</strong> 5-15 minutes per session, 1-2 times daily</li>
          <li><strong>Intermediate:</strong> 15-30 minutes per session, 2-3 times daily</li>
          <li><strong>Experienced:</strong> 30-45 minutes per session, as needed</li>
          <li><strong>Maximum:</strong> No more than 2 hours total VR use per day</li>
        </ul>
        
        <h2>When to Stop Immediately</h2>
        <p>Discontinue VR use and seek medical attention if you experience:</p>
        <ul>
          <li>Severe dizziness that persists after removing headset</li>
          <li>Vision changes or double vision</li>
          <li>Chest pain or difficulty breathing</li>
          <li>Severe headache or migraine</li>
          <li>Loss of balance or coordination</li>
          <li>Panic attack or extreme anxiety</li>
        </ul>
        
        <h2>Alcohol and Substance Use</h2>
        <p><strong>Never use VR while under the influence</strong> of alcohol, recreational drugs, or medications that cause drowsiness. This significantly increases the risk of falls, injuries, and adverse reactions.</p>
        
        <h2>Eye Health and VR</h2>
        <p>Protect your vision during VR use:</p>
        <ul>
          <li>Adjust IPD (interpupillary distance) settings for your eyes</li>
          <li>Use the correct prescription lens inserts if needed</li>
          <li>Blink regularly to prevent dry eyes</li>
          <li>Take breaks if you experience eye strain</li>
          <li>Clean lenses regularly to maintain clarity</li>
        </ul>
        
        <h2>VR Therapy vs. Traditional Therapy</h2>
        <p><strong>Important Disclaimer:</strong> VR therapy is a complementary wellness tool and should not replace professional mental health care. It works best when used alongside traditional therapy, medication (if prescribed), and under the guidance of healthcare professionals.</p>
        
        <h2>Best Practices Summary</h2>
        <ul>
          <li>Start with short sessions and build up tolerance</li>
          <li>Use VR in a safe, clear environment</li>
          <li>Take regular breaks (10-15 minutes every 30 minutes)</li>
          <li>Stay hydrated during sessions</li>
          <li>Listen to your body and stop if uncomfortable</li>
          <li>Maintain your equipment properly</li>
          <li>Consult healthcare providers about any concerns</li>
        </ul>
        
        <p>By following these guidelines, adult users can safely enjoy the therapeutic benefits of VR while minimizing potential risks. Remember, everyone's tolerance is different - what works for one person may not work for another. Always prioritize your safety and comfort.</p>
      `
    },
    {
      id: 14,
      title: 'Protecting Young Minds: VR Usage Guidelines for Children',
      excerpt: 'Expert recommendations on age-appropriate VR use, parental supervision, session limits, and developmental considerations for children and adolescents.',
      category: 'wellness',
      source: 'Pediatric Digital Health',
      date: '2025-01-16',
      image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800',
      readTime: '10 min read',
      author: 'Dr. Lisa Thompson',
      content: `
        <h2>VR and Child Development: What Parents Need to Know</h2>
        <p>Virtual Reality can offer educational and therapeutic benefits for children, but it requires careful consideration of developmental stages, safety protocols, and appropriate supervision. This comprehensive guide helps parents make informed decisions about VR use for their children.</p>
        
        <h2>Age Recommendations</h2>
        <p>Most VR manufacturers and health experts provide clear age guidelines:</p>
        
        <h3>Under 13 Years: Not Recommended</h3>
        <p>Children under 13 should generally avoid VR headsets due to:</p>
        <ul>
          <li><strong>Vision Development:</strong> Eyes are still developing; VR may cause eye strain or affect visual development</li>
          <li><strong>IPD Limitations:</strong> Most headsets are designed for adult interpupillary distances</li>
          <li><strong>Weight and Fit:</strong> Headsets may be too heavy or not fit properly</li>
          <li><strong>Cognitive Development:</strong> Difficulty distinguishing virtual from reality</li>
        </ul>
        
        <h3>Ages 13-17: Supervised Use Only</h3>
        <p>Adolescents can use VR with proper guidelines and parental oversight.</p>
        
        <h2>Parental Supervision Requirements</h2>
        <p>If you decide to allow VR use for teens (13+), active supervision is essential:</p>
        
        <h3>Before Each Session:</h3>
        <ul>
          <li>Review the content your child will experience</li>
          <li>Ensure proper headset fit and comfort</li>
          <li>Explain how to remove the headset quickly if needed</li>
          <li>Set clear time limits before starting</li>
          <li>Check that the play area is safe and clear</li>
        </ul>
        
        <h3>During Sessions:</h3>
        <ul>
          <li>Stay in the same room and maintain visual contact</li>
          <li>Watch for signs of discomfort or distress</li>
          <li>Monitor session duration closely</li>
          <li>Be ready to assist if child becomes disoriented</li>
          <li>Ensure they take mandatory breaks</li>
        </ul>
        
        <h3>After Sessions:</h3>
        <ul>
          <li>Ask about their experience and any discomfort</li>
          <li>Watch for delayed symptoms (nausea, headache, dizziness)</li>
          <li>Discuss content and emotional responses</li>
          <li>Monitor behavior changes over the next few hours</li>
        </ul>
        
        <h2>Session Duration Limits for Children</h2>
        <p>Stricter time limits are crucial for young users:</p>
        
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
          <tr style="background: rgba(191, 255, 0, 0.1);">
            <th style="padding: 10px; text-align: left; border: 1px solid rgba(255,255,255,0.1);">Age Group</th>
            <th style="padding: 10px; text-align: left; border: 1px solid rgba(255,255,255,0.1);">Maximum Per Session</th>
            <th style="padding: 10px; text-align: left; border: 1px solid rgba(255,255,255,0.1);">Daily Maximum</th>
            <th style="padding: 10px; text-align: left; border: 1px solid rgba(255,255,255,0.1);">Break Frequency</th>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid rgba(255,255,255,0.1);">13-15 years</td>
            <td style="padding: 10px; border: 1px solid rgba(255,255,255,0.1);">15-20 minutes</td>
            <td style="padding: 10px; border: 1px solid rgba(255,255,255,0.1);">30-40 minutes</td>
            <td style="padding: 10px; border: 1px solid rgba(255,255,255,0.1);">Every 10 minutes</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid rgba(255,255,255,0.1);">16-17 years</td>
            <td style="padding: 10px; border: 1px solid rgba(255,255,255,0.1);">20-30 minutes</td>
            <td style="padding: 10px; border: 1px solid rgba(255,255,255,0.1);">60 minutes</td>
            <td style="padding: 10px; border: 1px solid rgba(255,255,255,0.1);">Every 15 minutes</td>
          </tr>
        </table>
        
        <h2>Warning Signs to Watch For</h2>
        <p>Parents should immediately stop VR use if children exhibit:</p>
        
        <h3>Physical Symptoms:</h3>
        <ul>
          <li>Nausea or vomiting</li>
          <li>Dizziness or loss of balance</li>
          <li>Headaches or eye pain</li>
          <li>Excessive sweating or paleness</li>
          <li>Disorientation lasting more than a few minutes</li>
        </ul>
        
        <h3>Behavioral Changes:</h3>
        <ul>
          <li>Difficulty distinguishing VR from reality</li>
          <li>Nightmares or sleep disturbances</li>
          <li>Increased anxiety or fear</li>
          <li>Social withdrawal after VR use</li>
          <li>Obsessive thoughts about VR content</li>
        </ul>
        
        <h2>Content Appropriateness</h2>
        <p>Not all VR content is suitable for children, even with age ratings:</p>
        
        <h3>Recommended Content for Teens:</h3>
        <ul>
          <li>Guided meditation and mindfulness</li>
          <li>Educational experiences (virtual museums, space exploration)</li>
          <li>Gentle relaxation environments (nature scenes, calming music)</li>
          <li>Age-appropriate therapy content under professional guidance</li>
        </ul>
        
        <h3>Content to Avoid for Children and Teens:</h3>
        <ul>
          <li>Horror or intense fear-inducing content</li>
          <li>Violent or graphic experiences</li>
          <li>Fast-paced action that increases motion sickness</li>
          <li>Socially isolating experiences</li>
          <li>Content with addictive gameplay mechanics</li>
        </ul>
        
        <h2>VR Therapy for Children: Special Considerations</h2>
        <p>If considering VR therapy for a child's mental health:</p>
        
        <ul>
          <li><strong>Professional Oversight Required:</strong> Only use therapeutic VR under the guidance of a licensed child psychologist or psychiatrist</li>
          <li><strong>Parental Involvement:</strong> Parents should be part of the treatment planning and review process</li>
          <li><strong>Regular Assessments:</strong> Monitor effectiveness and any adverse reactions closely</li>
          <li><strong>Complementary Treatment:</strong> VR should supplement, not replace, traditional therapy</li>
          <li><strong>Consent and Comfort:</strong> Children should willingly participate and feel comfortable stopping at any time</li>
        </ul>
        
        <h2>Physical Safety for Children</h2>
        <p>Children may be more prone to accidents in VR due to limited spatial awareness:</p>
        
        <ul>
          <li>Use boundary systems and stay-in-place experiences only</li>
          <li>Cushion hard surfaces nearby</li>
          <li>Remove all furniture and obstacles from the area</li>
          <li>Never allow VR use near stairs or elevated surfaces</li>
          <li>Ensure proper headset fit to prevent it from falling off</li>
          <li>Use shorter cables or wireless systems to prevent tripping</li>
        </ul>
        
        <h2>Social and Emotional Development</h2>
        <p>Balance VR use with real-world activities:</p>
        
        <ul>
          <li>Ensure VR doesn't replace face-to-face social interaction</li>
          <li>Maintain outdoor play and physical activity time</li>
          <li>Encourage discussion about VR experiences</li>
          <li>Monitor for signs of VR dependency or preference over reality</li>
          <li>Set clear boundaries and stick to them</li>
        </ul>
        
        <h2>Hygiene and Equipment Care</h2>
        <p>Children's headsets require extra attention to hygiene:</p>
        
        <ul>
          <li>Clean face cushions after each use with antibacterial wipes</li>
          <li>Don't share headsets between children without sanitizing</li>
          <li>Check for skin irritation from prolonged contact</li>
          <li>Replace worn padding regularly</li>
          <li>Store properly to prevent damage</li>
        </ul>
        
        <h2>When VR May Be Beneficial for Children</h2>
        <p>With proper precautions, VR can help teens with:</p>
        
        <ul>
          <li>Social anxiety (controlled exposure to social situations)</li>
          <li>Specific phobias (gradual desensitization)</li>
          <li>Focus and attention (mindfulness training)</li>
          <li>Stress management (relaxation techniques)</li>
          <li>Pain management during medical procedures</li>
        </ul>
        
        <h2>Red Flags: When to Avoid VR Entirely</h2>
        <p>Some children should not use VR at all:</p>
        
        <ul>
          <li>History of seizures or epilepsy</li>
          <li>Severe vision problems or eye conditions</li>
          <li>Inner ear disorders or balance issues</li>
          <li>Extreme motion sickness susceptibility</li>
          <li>Severe psychological disorders without professional guidance</li>
          <li>Recent head injuries or concussions</li>
        </ul>
        
        <h2>Parental Control Features</h2>
        <p>Utilize built-in safety features:</p>
        
        <ul>
          <li>Set up parental controls on the VR device</li>
          <li>Enable time limit features</li>
          <li>Review and approve content before allowing access</li>
          <li>Monitor usage through companion apps</li>
          <li>Disable in-app purchases</li>
          <li>Control social features and multiplayer access</li>
        </ul>
        
        <h2>Final Recommendations for Parents</h2>
        
        <p><strong>Remember:</strong> Every child is different. What's safe and appropriate for one teen may not be for another. Trust your parental instincts and don't hesitate to consult with your child's pediatrician or a child development specialist if you have concerns.</p>
        
        <h3>Key Takeaways:</h3>
        <ul>
          <li>Wait until at least age 13 before introducing VR</li>
          <li>Always supervise sessions actively</li>
          <li>Enforce strict time limits (15-20 min max per session)</li>
          <li>Choose age-appropriate, calm content</li>
          <li>Watch for physical and behavioral warning signs</li>
          <li>Maintain balance with real-world activities</li>
          <li>Seek professional guidance for therapeutic use</li>
          <li>When in doubt, err on the side of caution</li>
        </ul>
        
        <p>VR technology offers exciting possibilities, but children's safety and healthy development must always come first. By following these guidelines, parents can make informed decisions that protect their children while allowing them to benefit from age-appropriate VR experiences.</p>
      `
    },
    {
      id: 15,
      title: 'Understanding Motion Sickness in VR: Prevention and Solutions',
      excerpt: 'Learn why VR motion sickness occurs, who is most susceptible, and proven techniques to minimize discomfort during therapeutic VR experiences.',
      category: 'research',
      source: 'Virtual Reality Health Journal',
      date: '2025-01-14',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800',
      readTime: '9 min read',
      author: 'Dr. Marcus Chen',
      content: `
        <h2>What Is VR Motion Sickness?</h2>
        <p>Virtual Reality Motion Sickness, also known as cybersickness or VR sickness, is a form of motion sickness that occurs when using VR headsets. It's characterized by symptoms similar to traditional motion sickness but with some unique VR-specific triggers.</p>
        
        <p>Unlike motion sickness from cars or boats, VR sickness happens because your body is stationary while your eyes perceive movement. This sensory conflict confuses your brain and can trigger uncomfortable symptoms.</p>
        
        <h2>Why Does VR Motion Sickness Happen?</h2>
        <p>The science behind VR sickness involves a phenomenon called <strong>sensory conflict theory</strong>:</p>
        
        <ul>
          <li><strong>Visual Input:</strong> Your eyes see yourself moving through a virtual environment</li>
          <li><strong>Vestibular Input:</strong> Your inner ear (balance system) senses that you're sitting still</li>
          <li><strong>Brain Confusion:</strong> Your brain receives conflicting signals and can't reconcile the difference</li>
          <li><strong>Physical Response:</strong> This conflict triggers symptoms similar to poisoning (your brain's protective response)</li>
        </ul>
        
        <h2>Common Symptoms</h2>
        <p>VR motion sickness symptoms range from mild to severe:</p>
        
        <h3>Mild Symptoms:</h3>
        <ul>
          <li>General discomfort or unease</li>
          <li>Mild headache</li>
          <li>Slight eye strain</li>
          <li>Warm feeling or mild sweating</li>
        </ul>
        
        <h3>Moderate Symptoms:</h3>
        <ul>
          <li>Noticeable nausea</li>
          <li>Dizziness or vertigo</li>
          <li>Difficulty focusing</li>
          <li>Increased sweating</li>
          <li>Fatigue</li>
        </ul>
        
        <h3>Severe Symptoms:</h3>
        <ul>
          <li>Intense nausea or vomiting</li>
          <li>Severe disorientation</li>
          <li>Balance problems</li>
          <li>Pallor (pale skin)</li>
          <li>Cold sweats</li>
        </ul>
        
        <p><strong>Important:</strong> If you experience severe symptoms, remove the headset immediately and rest until symptoms subside.</p>
        
        <h2>Who Is Most Susceptible?</h2>
        <p>While anyone can experience VR sickness, certain factors increase susceptibility:</p>
        
        <h3>Higher Risk Groups:</h3>
        <ul>
          <li><strong>Women:</strong> Studies show women are 2-3 times more likely to experience VR sickness</li>
          <li><strong>People prone to motion sickness:</strong> If you get car sick, you're more likely to experience VR sickness</li>
          <li><strong>VR beginners:</strong> First-time users are more susceptible (tolerance builds over time)</li>
          <li><strong>Migraine sufferers:</strong> Higher sensitivity to visual stimuli</li>
          <li><strong>Older adults:</strong> Age-related changes in vestibular function can increase susceptibility</li>
        </ul>
        
        <h3>Lower Risk Groups:</h3>
        <ul>
          <li>Gamers with extensive screen time experience</li>
          <li>People who rarely experience motion sickness</li>
          <li>Regular VR users (adaptation occurs)</li>
          <li>Younger adults (ages 18-40)</li>
        </ul>
        
        <h2>Prevention Strategies</h2>
        <p>The good news: VR motion sickness is largely preventable with the right approaches:</p>
        
        <h3>Before Your VR Session:</h3>
        <ul>
          <li><strong>Eat Light:</strong> Avoid heavy meals 1-2 hours before VR use, but don't use VR on an empty stomach</li>
          <li><strong>Stay Hydrated:</strong> Drink water before and during VR sessions</li>
          <li><strong>Get Adequate Rest:</strong> Fatigue increases susceptibility to motion sickness</li>
          <li><strong>Avoid Alcohol:</strong> Even small amounts can increase VR sickness</li>
          <li><strong>Check Your Equipment:</strong> Ensure your headset is properly calibrated and clean</li>
        </ul>
        
        <h3>During Your VR Session:</h3>
        <ul>
          <li><strong>Start Slow:</strong> Begin with 5-10 minute sessions, even if you feel fine</li>
          <li><strong>Choose Stationary Experiences:</strong> Avoid high-movement content initially</li>
          <li><strong>Proper Fit:</strong> Adjust headset straps for comfort without being too tight</li>
          <li><strong>Focus on Fixed Points:</strong> If feeling queasy, focus on stationary objects in VR</li>
          <li><strong>Natural Movement:</strong> Turn your whole body instead of using joystick controls</li>
          <li><strong>Teleport Movement:</strong> Use teleportation instead of smooth locomotion when available</li>
          <li><strong>Fresh Air:</strong> Ensure good ventilation in your VR space</li>
          <li><strong>Take Breaks:</strong> Stop every 15-20 minutes, even if you feel fine</li>
        </ul>
        
        <h3>After Your VR Session:</h3>
        <ul>
          <li>Rest for a few minutes before standing or walking</li>
          <li>Avoid driving immediately after VR use</li>
          <li>Stay hydrated</li>
          <li>If symptoms persist, lie down until they pass</li>
        </ul>
        
        <h2>Technical Solutions</h2>
        <p>Modern VR technology includes features to reduce motion sickness:</p>
        
        <h3>Hardware Improvements:</h3>
        <ul>
          <li><strong>Higher Refresh Rates:</strong> 90Hz+ reduces motion blur and sickness</li>
          <li><strong>Lower Latency:</strong> Faster response time between movement and display</li>
          <li><strong>Higher Resolution:</strong> Clearer images reduce eye strain</li>
          <li><strong>Proper IPD Adjustment:</strong> Customize interpupillary distance for your eyes</li>
        </ul>
        
        <h3>Software Features:</h3>
        <ul>
          <li><strong>Comfort Modes:</strong> Many apps offer reduced motion options</li>
          <li><strong>Vignetting:</strong> Blurring peripheral vision during movement</li>
          <li><strong>Fixed Reference Points:</strong> Virtual nose or cockpit for orientation</li>
          <li><strong>Snap Turning:</strong> Discrete rotation instead of smooth turning</li>
          <li><strong>Reduced Field of View:</strong> During high-motion scenes</li>
        </ul>
        
        <h2>Building VR Tolerance</h2>
        <p>Good news: most people can build tolerance to VR motion sickness over time!</p>
        
        <h3>Adaptation Protocol:</h3>
        <ul>
          <li><strong>Week 1:</strong> 5-10 minute sessions, once daily, stationary content only</li>
          <li><strong>Week 2:</strong> 10-15 minute sessions, once or twice daily, minimal movement</li>
          <li><strong>Week 3:</strong> 15-20 minute sessions, introduce gentle movement</li>
          <li><strong>Week 4+:</strong> Gradually increase to 30-45 minutes as comfortable</li>
        </ul>
        
        <p><strong>Key Rule:</strong> Stop immediately if symptoms appear. Never try to "push through" VR sickness - this can worsen symptoms and slow adaptation.</p>
        
        <h2>Natural Remedies</h2>
        <p>Several natural approaches can help reduce VR motion sickness:</p>
        
        <ul>
          <li><strong>Ginger:</strong> Ginger tea or supplements 30 minutes before VR can reduce nausea</li>
          <li><strong>Peppermint:</strong> Peppermint aromatherapy or tea may help with queasiness</li>
          <li><strong>Acupressure:</strong> Wristbands designed for motion sickness (P6 pressure point)</li>
          <li><strong>Deep Breathing:</strong> Slow, controlled breathing can reduce symptoms</li>
          <li><strong>Cold Compress:</strong> Cool cloth on forehead or neck if feeling warm</li>
        </ul>
        
        <h2>Medication Options</h2>
        <p>For those with persistent VR motion sickness, medical interventions may help:</p>
        
        <h3>Over-the-Counter:</h3>
        <ul>
          <li>Dramamine (Dimenhydrinate) - take 30-60 minutes before VR</li>
          <li>Bonine (Meclizine) - less drowsy alternative</li>
          <li>Ginger supplements</li>
        </ul>
        
        <h3>Prescription Options:</h3>
        <ul>
          <li>Scopolamine patches (for severe cases)</li>
          <li>Anti-nausea medications</li>
        </ul>
        
        <p><strong>Always consult your doctor</strong> before taking medication for VR sickness, especially if you have other medical conditions.</p>
        
        <h2>When to Avoid VR</h2>
        <p>Skip VR sessions if you:</p>
        
        <ul>
          <li>Are currently experiencing a migraine</li>
          <li>Feel nauseous or unwell from other causes</li>
          <li>Haven't slept well</li>
          <li>Have been drinking alcohol</li>
          <li>Are taking medications that cause dizziness</li>
          <li>Are experiencing inner ear problems</li>
        </ul>
        
        <h2>VR for Therapy: Special Considerations</h2>
        <p>When using VR for therapeutic purposes, motion sickness prevention is especially important:</p>
        
        <ul>
          <li><strong>Inform Your Therapist:</strong> Discuss any history of motion sickness</li>
          <li><strong>Choose Appropriate Content:</strong> Therapeutic VR should use low-motion experiences</li>
          <li><strong>Seated Sessions:</strong> Most therapy VR is designed for seated use</li>
          <li><strong>Professional Guidance:</strong> Therapists can adjust experiences based on your tolerance</li>
          <li><strong>Gradual Exposure:</strong> Start with simpler environments before complex ones</li>
        </ul>
        
        <h2>Myths vs. Facts</h2>
        
        <h3>Myth: "VR sickness means VR isn't for you"</h3>
        <p><strong>Fact:</strong> Most people can build tolerance with gradual exposure. Initial sickness doesn't predict long-term compatibility.</p>
        
        <h3>Myth: "You should push through VR sickness to adapt faster"</h3>
        <p><strong>Fact:</strong> This can make symptoms worse and create negative associations. Always stop when symptoms appear.</p>
        
        <h3>Myth: "All VR experiences cause motion sickness equally"</h3>
        <p><strong>Fact:</strong> Stationary, slow-paced experiences cause far less sickness than high-motion content.</p>
        
        <h3>Myth: "VR sickness only affects people with weak stomachs"</h3>
        <p><strong>Fact:</strong> It's a neurological response to sensory conflict, not a sign of weakness.</p>
        
        <h2>The Future of VR Motion Sickness</h2>
        <p>Exciting developments are reducing VR sickness:</p>
        
        <ul>
          <li><strong>Galvanic Vestibular Stimulation:</strong> Electrical stimulation to align visual and vestibular inputs</li>
          <li><strong>AI-Powered Adaptation:</strong> Systems that learn your susceptibility and adjust automatically</li>
          <li><strong>Higher Frame Rates:</strong> 120Hz+ headsets becoming standard</li>
          <li><strong>Improved Tracking:</strong> Reducing latency to imperceptible levels</li>
          <li><strong>Foveated Rendering:</strong> Matching how human eyes naturally see</li>
        </ul>
        
        <h2>Key Takeaways</h2>
        
        <ul>
          <li>VR motion sickness is common but preventable</li>
          <li>It's caused by sensory conflict, not weakness</li>
          <li>Most people can build tolerance over time</li>
          <li>Start with short, stationary experiences</li>
          <li>Never push through symptoms - stop immediately</li>
          <li>Proper equipment setup is crucial</li>
          <li>Natural remedies and medications can help</li>
          <li>Technology improvements are reducing the issue</li>
        </ul>
        
        <p>Understanding VR motion sickness empowers you to prevent and manage it effectively. With the right approach, most people can enjoy therapeutic VR experiences comfortably. Listen to your body, start slowly, and gradually build your VR tolerance for the best experience.</p>
      `
    },
    // Add more blog content as needed
  ];

  const blog = blogs.find(b => b.id === parseInt(id));

  if (!blog) {
    return (
      <GridBackground className="min-h-screen">
        <Navbar />
        <div className="pt-32 pb-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-white mb-6">Blog Not Found</h1>
            <button onClick={() => navigate('/blogs')} className="btn-primary">
              Back to Blogs
            </button>
          </div>
        </div>
        <Footer />
      </GridBackground>
    );
  }

  const categoryColors = {
    research: { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30' },
    technology: { bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/30' },
    wellness: { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30' }
  };

  const categoryColor = categoryColors[blog.category] || categoryColors.wellness;

  return (
    <GridBackground className="min-h-screen">
      <Navbar transparent={true} />

      {/* Hero Section with Featured Image */}
      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          {/* Back Button */}
          <button 
            onClick={() => navigate('/blogs')}
            className="mb-8 flex items-center space-x-2 text-gray-400 hover:text-vyoma-green transition-all hover:translate-x-[-4px] group"
          >
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="font-medium">Back to Blogs</span>
          </button>

          {/* Hero Image with Overlay */}
          <div className="relative rounded-3xl overflow-hidden mb-12 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10"></div>
            <img 
              src={blog.image}
              alt={blog.title}
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-20">
              <div className="max-w-4xl">
                <div className={`inline-flex items-center space-x-2 ${categoryColor.bg} ${categoryColor.text} px-4 py-2 rounded-full text-sm font-bold mb-4 border ${categoryColor.border}`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  <span>{blog.category.toUpperCase()}</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">{blog.title}</h1>
                <p className="text-xl text-gray-300 mb-6 leading-relaxed">{blog.excerpt}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Article Meta */}
          <div className="glass rounded-2xl p-6 mb-8 border border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-gradient-to-br from-vyoma-purple via-vyoma-pink to-vyoma-blue rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">{blog.author.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div>
                  <p className="text-white font-bold text-lg">{blog.author}</p>
                  <p className="text-gray-400 text-sm">Medical & VR Expert</p>
                </div>
              </div>
              <div className="flex items-center space-x-6 text-gray-400 text-sm">
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-vyoma-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>{new Date(blog.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-vyoma-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{blog.readTime}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-vyoma-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                  <span className="font-semibold">{blog.source}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Article Content */}
          <article className="glass rounded-2xl p-8 md:p-12 border border-white/10 shadow-2xl">
            <div 
              className="blog-content prose prose-invert prose-lg max-w-none
                prose-headings:font-bold prose-headings:tracking-tight
                prose-h2:text-3xl prose-h2:text-white prose-h2:mb-6 prose-h2:mt-10 prose-h2:pb-3 prose-h2:border-b prose-h2:border-vyoma-green/30
                prose-h3:text-2xl prose-h3:text-white prose-h3:mb-4 prose-h3:mt-8
                prose-p:text-gray-300 prose-p:leading-relaxed prose-p:mb-6 prose-p:text-[17px]
                prose-ul:text-gray-300 prose-ul:mb-6 prose-ul:space-y-2
                prose-ol:text-gray-300 prose-ol:mb-6 prose-ol:space-y-2
                prose-li:mb-2 prose-li:leading-relaxed
                prose-strong:text-vyoma-green prose-strong:font-bold
                prose-a:text-vyoma-purple prose-a:no-underline hover:prose-a:text-vyoma-pink prose-a:transition-colors
                prose-code:text-vyoma-pink prose-code:bg-white/5 prose-code:px-2 prose-code:py-1 prose-code:rounded
                prose-blockquote:border-l-4 prose-blockquote:border-vyoma-green prose-blockquote:bg-white/5 prose-blockquote:px-6 prose-blockquote:py-4 prose-blockquote:rounded-r-lg
                first:prose-p:text-xl first:prose-p:text-gray-200 first:prose-p:leading-relaxed first:prose-p:font-medium
                prose-table:border prose-table:border-white/10 prose-table:rounded-lg prose-table:overflow-hidden
                prose-thead:bg-vyoma-green/10 prose-th:text-white prose-th:font-bold prose-th:p-4
                prose-td:p-4 prose-td:border-t prose-td:border-white/10
                prose-tr:transition-colors hover:prose-tr:bg-white/5"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
          </article>

          {/* Share Section */}
          <div className="glass rounded-2xl p-8 mt-8 border border-white/10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2 flex items-center">
                  <svg className="w-6 h-6 mr-2 text-vyoma-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  Share this article
                </h3>
                <p className="text-gray-400">Help others discover important VR therapy insights</p>
              </div>
              <div className="flex space-x-3">
                <button className="group relative w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center hover:scale-110 transition-all shadow-lg hover:shadow-blue-500/50">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                  <span className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Twitter</span>
                </button>
                <button className="group relative w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center hover:scale-110 transition-all shadow-lg hover:shadow-blue-600/50">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                  </svg>
                  <span className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Facebook</span>
                </button>
                <button className="group relative w-12 h-12 bg-gradient-to-br from-blue-700 to-blue-800 rounded-xl flex items-center justify-center hover:scale-110 transition-all shadow-lg hover:shadow-blue-700/50">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                  <span className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">LinkedIn</span>
                </button>
                <button className="group relative w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-700 rounded-xl flex items-center justify-center hover:scale-110 transition-all shadow-lg hover:shadow-gray-600/50">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  <span className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Copy Link</span>
                </button>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="glass rounded-2xl p-8 mt-8 border border-vyoma-green/30 bg-gradient-to-r from-vyoma-green/5 to-vyoma-purple/5">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-2">Ready to experience VR therapy?</h3>
                <p className="text-gray-300">Take our stress assessment and start your personalized wellness journey today.</p>
              </div>
              <button 
                onClick={() => navigate('/stress-assessment')}
                className="btn-primary whitespace-nowrap px-8 py-4 text-lg font-bold shadow-xl hover:shadow-vyoma-green/50"
              >
                Start Assessment
              </button>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-bold text-white flex items-center">
                <svg className="w-8 h-8 mr-3 text-vyoma-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                Related Articles
              </h3>
              <button 
                onClick={() => navigate('/blogs')}
                className="text-vyoma-green hover:text-vyoma-pink transition-colors font-semibold flex items-center space-x-2"
              >
                <span>View All</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogs.filter(b => b.id !== blog.id && b.category === blog.category).slice(0, 2).map((relatedBlog) => {
                const relatedCategoryColor = categoryColors[relatedBlog.category] || categoryColors.wellness;
                return (
                  <div 
                    key={relatedBlog.id} 
                    onClick={() => {
                      navigate(`/blogs/${relatedBlog.id}`);
                      window.scrollTo(0, 0);
                    }}
                    className="glass rounded-2xl overflow-hidden border border-white/10 cursor-pointer group hover:border-vyoma-green/50 transition-all hover:scale-[1.02] hover:shadow-2xl"
                  >
                    <div className="relative overflow-hidden">
                      <img 
                        src={relatedBlog.image}
                        alt={relatedBlog.title}
                        className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className={`${relatedCategoryColor.bg} ${relatedCategoryColor.text} px-3 py-1 rounded-full text-xs font-bold border ${relatedCategoryColor.border}`}>
                          {relatedBlog.category.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h4 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-vyoma-green transition-colors">{relatedBlog.title}</h4>
                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{relatedBlog.excerpt}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span className="flex items-center space-x-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{relatedBlog.readTime}</span>
                        </span>
                        <span className="text-vyoma-green group-hover:translate-x-1 transition-transform">Read More →</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <style>{`
        .blog-content ul li::marker {
          color: rgba(191, 255, 0, 0.6);
        }
        .blog-content ol li::marker {
          color: rgba(191, 255, 0, 0.8);
          font-weight: bold;
        }
        .blog-content table {
          background: rgba(255, 255, 255, 0.03);
        }
        .blog-content h2::before {
          content: '';
          display: inline-block;
          width: 4px;
          height: 32px;
          background: linear-gradient(to bottom, #BFFF00, #A855F7);
          margin-right: 12px;
          border-radius: 2px;
        }
        .blog-content h3 {
          position: relative;
          padding-left: 20px;
        }
        .blog-content h3::before {
          content: '';
          position: absolute;
          left: 0;
          top: 8px;
          width: 8px;
          height: 8px;
          background: #BFFF00;
          border-radius: 50%;
        }
      `}</style>
    </GridBackground>
  );
};

export default BlogDetail;
