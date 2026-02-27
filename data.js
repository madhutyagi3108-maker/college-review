// CollegeJaano - Mock Data

const collegesData = [
    {
        id: 1, name: "Indian Institute of Technology, Delhi",
        shortName: "IIT Delhi", location: "New Delhi, Delhi",
        category: "engineering", rating: 4.8, reviews: 2450,
        fees: "₹2.2L/year", rank: 1, badge: "NIRF #1",
        tags: ["Engineering", "Research", "NAAC A++"],
        description: "One of India's premier engineering institutions known for cutting-edge research and innovation.",
        established: "1961", type: "Public", accreditation: "NAAC A++",
        courses: ["B.Tech", "M.Tech", "Ph.D", "MBA"],
        placement: "98%", avgPackage: "₹16.5 LPA", highestPackage: "₹2.1 Cr",
        ratings: { academics: 4.9, faculty: 4.7, infrastructure: 4.6, placements: 4.9, campus: 4.5, value: 4.3 }
    },
    {
        id: 2, name: "Indian Institute of Technology, Bombay",
        shortName: "IIT Bombay", location: "Mumbai, Maharashtra",
        category: "engineering", rating: 4.8, reviews: 2380,
        fees: "₹2.2L/year", rank: 2, badge: "NIRF #2",
        tags: ["Engineering", "Research", "NAAC A++"],
        description: "A leading technological university with world-class facilities and global recognition.",
        established: "1958", type: "Public", accreditation: "NAAC A++",
        courses: ["B.Tech", "M.Tech", "Ph.D", "M.Sc"],
        placement: "97%", avgPackage: "₹18.8 LPA", highestPackage: "₹2.3 Cr",
        ratings: { academics: 4.9, faculty: 4.8, infrastructure: 4.7, placements: 4.9, campus: 4.6, value: 4.4 }
    },
    {
        id: 3, name: "BITS Pilani",
        shortName: "BITS Pilani", location: "Pilani, Rajasthan",
        category: "engineering", rating: 4.6, reviews: 1890,
        fees: "₹5.5L/year", rank: 3, badge: "Top Private",
        tags: ["Engineering", "Private", "NAAC A"],
        description: "India's top private engineering university known for flexible academics and strong industry ties.",
        established: "1964", type: "Private", accreditation: "NAAC A",
        courses: ["B.E.", "M.E.", "Ph.D", "M.Sc"],
        placement: "95%", avgPackage: "₹12.5 LPA", highestPackage: "₹1.5 Cr",
        ratings: { academics: 4.7, faculty: 4.5, infrastructure: 4.4, placements: 4.6, campus: 4.3, value: 4.0 }
    },
    {
        id: 4, name: "All India Institute of Medical Sciences",
        shortName: "AIIMS Delhi", location: "New Delhi, Delhi",
        category: "medical", rating: 4.9, reviews: 1650,
        fees: "₹1.6K/year", rank: 1, badge: "Medical #1",
        tags: ["Medical", "Government", "NAAC A++"],
        description: "The most prestigious medical institute in India with world-class healthcare education.",
        established: "1956", type: "Public", accreditation: "NAAC A++",
        courses: ["MBBS", "MD", "MS", "DM", "M.Ch"],
        placement: "99%", avgPackage: "₹15 LPA", highestPackage: "₹50 LPA",
        ratings: { academics: 4.9, faculty: 4.9, infrastructure: 4.7, placements: 4.8, campus: 4.5, value: 4.9 }
    },
    {
        id: 5, name: "IIM Ahmedabad",
        shortName: "IIM-A", location: "Ahmedabad, Gujarat",
        category: "management", rating: 4.9, reviews: 1200,
        fees: "₹23L/2 years", rank: 1, badge: "MBA #1",
        tags: ["Management", "MBA", "AACSB"],
        description: "India's premier management school with world-class business education and placements.",
        established: "1961", type: "Public", accreditation: "AACSB, EQUIS",
        courses: ["MBA", "Ph.D", "PGPX"],
        placement: "100%", avgPackage: "₹32 LPA", highestPackage: "₹1.2 Cr",
        ratings: { academics: 4.9, faculty: 4.8, infrastructure: 4.7, placements: 5.0, campus: 4.6, value: 4.5 }
    },
    {
        id: 6, name: "National Law School, Bangalore",
        shortName: "NLSIU", location: "Bangalore, Karnataka",
        category: "law", rating: 4.7, reviews: 890,
        fees: "₹2.4L/year", rank: 1, badge: "Law #1",
        tags: ["Law", "NAAC A++", "Top NLU"],
        description: "India's top law school known for its rigorous academic curriculum and distinguished alumni.",
        established: "1987", type: "Public", accreditation: "NAAC A++",
        courses: ["BA LLB", "LLM", "Ph.D"],
        placement: "96%", avgPackage: "₹18 LPA", highestPackage: "₹45 LPA",
        ratings: { academics: 4.8, faculty: 4.6, infrastructure: 4.5, placements: 4.7, campus: 4.3, value: 4.4 }
    },
    {
        id: 7, name: "NIT Trichy",
        shortName: "NIT Trichy", location: "Tiruchirappalli, Tamil Nadu",
        category: "engineering", rating: 4.5, reviews: 1750,
        fees: "₹1.5L/year", rank: 4, badge: "NIT #1",
        tags: ["Engineering", "NIT", "NAAC A++"],
        description: "The top-ranked National Institute of Technology with excellent engineering programs.",
        established: "1964", type: "Public", accreditation: "NAAC A++",
        courses: ["B.Tech", "M.Tech", "Ph.D", "MCA", "MBA"],
        placement: "93%", avgPackage: "₹9.5 LPA", highestPackage: "₹55 LPA",
        ratings: { academics: 4.5, faculty: 4.4, infrastructure: 4.3, placements: 4.5, campus: 4.2, value: 4.6 }
    },
    {
        id: 8, name: "VIT Vellore",
        shortName: "VIT", location: "Vellore, Tamil Nadu",
        category: "engineering", rating: 4.2, reviews: 3200,
        fees: "₹3.2L/year", rank: 5, badge: "Top Private",
        tags: ["Engineering", "Private", "NAAC A++"],
        description: "One of India's leading private universities with a diverse student community.",
        established: "1984", type: "Private", accreditation: "NAAC A++",
        courses: ["B.Tech", "M.Tech", "Ph.D", "MBA"],
        placement: "88%", avgPackage: "₹6.8 LPA", highestPackage: "₹44 LPA",
        ratings: { academics: 4.2, faculty: 4.0, infrastructure: 4.3, placements: 4.1, campus: 4.4, value: 3.8 }
    },
    {
        id: 9, name: "Christian Medical College",
        shortName: "CMC Vellore", location: "Vellore, Tamil Nadu",
        category: "medical", rating: 4.7, reviews: 980,
        fees: "₹55K/year", rank: 2, badge: "Medical #2",
        tags: ["Medical", "Private", "NAAC A++"],
        description: "One of India's best medical colleges known for excellent clinical training.",
        established: "1900", type: "Private", accreditation: "NAAC A++",
        courses: ["MBBS", "MD", "MS", "DM"],
        placement: "97%", avgPackage: "₹12 LPA", highestPackage: "₹40 LPA",
        ratings: { academics: 4.8, faculty: 4.7, infrastructure: 4.5, placements: 4.6, campus: 4.3, value: 4.7 }
    }
];

const reviewsData = [
    {
        id: 1, userId: 1, collegeId: 1, collegeName: "IIT Delhi",
        userName: "Rahul Sharma", initials: "RS",
        course: "B.Tech Computer Science", year: "2024",
        rating: 5, title: "World-class education and placements",
        content: "My four years at IIT Delhi were transformative. The faculty is outstanding, the research opportunities are endless, and the placement record speaks for itself. The campus culture encourages innovation and the peer group is incredibly talented.",
        date: "Feb 15, 2026", likes: 245, helpful: true
    },
    {
        id: 2, userId: 2, collegeId: 2, collegeName: "IIT Bombay",
        userName: "Priya Patel", initials: "PP",
        course: "B.Tech Electrical Engineering", year: "2023",
        rating: 5, title: "Best campus life and technical exposure",
        content: "IIT Bombay offers an unparalleled college experience. From tech fests to cultural events, Mood Indigo to Techfest, there's never a dull moment. Academically rigorous but extremely rewarding. The Powai campus is beautiful.",
        date: "Jan 28, 2026", likes: 198, helpful: true
    },
    {
        id: 3, userId: 3, collegeId: 5, collegeName: "IIM Ahmedabad",
        userName: "Arjun Verma", initials: "AV",
        course: "MBA", year: "2024",
        rating: 5, title: "MBA experience that changes your life",
        content: "IIM Ahmedabad's case-study method of teaching is phenomenal. The diverse batch, industry interactions, and placement process are top-notch. The red-brick campus has a charm of its own. Worth every penny!",
        date: "Jan 10, 2026", likes: 167, helpful: true
    },
    {
        id: 4, userId: 4, collegeId: 3, collegeName: "BITS Pilani",
        userName: "Sneha Gupta", initials: "SG",
        course: "B.E. Computer Science", year: "2024",
        rating: 4, title: "Great flexibility but expensive",
        content: "BITS Pilani gives you incredible freedom in choosing courses and managing your time. The practice school system is unique and gives real industry experience. However, the fees are on the higher side for the facilities provided.",
        date: "Dec 20, 2025", likes: 134, helpful: true
    },
    {
        id: 5, userId: 5, collegeId: 4, collegeName: "AIIMS Delhi",
        userName: "Dr. Kavita Singh", initials: "KS",
        course: "MBBS", year: "2023",
        rating: 5, title: "The pinnacle of medical education",
        content: "AIIMS Delhi is everything a medical aspirant dreams of. The clinical exposure is incredible, the faculty includes India's best doctors, and the research environment is world-class. The library and hospital facilities are unmatched.",
        date: "Dec 5, 2025", likes: 289, helpful: true
    },
    {
        id: 6, userId: 6, collegeId: 7, collegeName: "NIT Trichy",
        userName: "Vikram Reddy", initials: "VR",
        course: "B.Tech Mechanical", year: "2024",
        rating: 4, title: "Best NIT experience with great placements",
        content: "NIT Trichy offers excellent value for money. The placement season is strong, the campus is well-maintained, and the faculty is knowledgeable. Pragyan and Festember are amazing festivals. Highly recommended!",
        date: "Nov 18, 2025", likes: 156, helpful: true
    },
    {
        id: 7, userId: 7, collegeId: 6, collegeName: "NLSIU Bangalore",
        userName: "Aditi Iyer", initials: "AI",
        course: "BA LLB", year: "2023",
        rating: 5, title: "The Harvard of Indian law schools",
        content: "NLSIU shaped my legal career in ways I couldn't have imagined. The moot court culture, peer learning, and academic rigor are unmatched. The alumni network opens doors everywhere. A life-changing five years.",
        date: "Nov 2, 2025", likes: 178, helpful: true
    },
    {
        id: 8, userId: 8, collegeId: 8, collegeName: "VIT Vellore",
        userName: "Rohan Mehta", initials: "RM",
        course: "B.Tech CSE", year: "2024",
        rating: 4, title: "Good infrastructure, decent placements",
        content: "VIT has excellent infrastructure and a vibrant campus. The international exposure through semester abroad programs is great. Placements are improving every year. However, the academic pressure can be intense.",
        date: "Oct 15, 2025", likes: 112, helpful: true
    }
];

const searchSuggestions = [
    { text: "IIT Delhi", icon: "fa-university", type: "College" },
    { text: "IIT Bombay", icon: "fa-university", type: "College" },
    { text: "BITS Pilani", icon: "fa-university", type: "College" },
    { text: "Computer Science Engineering", icon: "fa-code", type: "Course" },
    { text: "MBA Programs", icon: "fa-briefcase", type: "Course" },
    { text: "MBBS Colleges", icon: "fa-heartbeat", type: "Course" },
    { text: "Engineering Colleges in Delhi", icon: "fa-map-marker-alt", type: "Location" },
    { text: "Medical Colleges in Mumbai", icon: "fa-map-marker-alt", type: "Location" },
    { text: "Top Private Engineering Colleges", icon: "fa-star", type: "Ranking" },
    { text: "NIT Trichy", icon: "fa-university", type: "College" },
    { text: "IIM Ahmedabad", icon: "fa-university", type: "College" },
    { text: "AIIMS Delhi", icon: "fa-university", type: "College" },
    { text: "Law Colleges in India", icon: "fa-gavel", type: "Course" },
    { text: "VIT Vellore", icon: "fa-university", type: "College" }
];
