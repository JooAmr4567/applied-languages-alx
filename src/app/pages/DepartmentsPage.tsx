import { Languages, MessageSquare, Briefcase, BookOpen, Globe, GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

export function DepartmentsPage() {
  const majors = [
    {
      icon: Languages,
      title: "Translation Major",
      color: "blue",
      description: "This major aims to introduce students to the field of translation, its trends, and its importance today. It focuses on developing translation skills for texts from Arabic into the first foreign language and vice versa.",
      focusAreas: [
        "Political and media translation",
        "Radio, television, newspapers, and internet translation",
        "Film translation and subtitling techniques",
        "Website translation",
        "Technological tools for translation",
        "Translation challenges and solutions"
      ],
      skills: [
        "Bilingual translation proficiency",
        "Media and film subtitling",
        "Technical translation tools",
        "Cultural adaptation"
      ]
    },
    {
      icon: MessageSquare,
      title: "Information and Communication Major",
      color: "green",
      description: "This major aims to provide students with the necessary techniques to develop, manage, and improve information systems. It studies the role of public and private organizations in utilizing information heritage.",
      focusAreas: [
        "Development and management of information systems",
        "Information system tools for management",
        "Information processing and dissemination",
        "Types of information systems in organizations",
        "Company data management",
        "Network infrastructure"
      ],
      skills: [
        "Information systems development",
        "Database management",
        "Network administration",
        "Information dissemination"
      ]
    },
    {
      icon: Briefcase,
      title: "International Trade Major",
      color: "orange",
      description: "This major aims to introduce students to the fundamental principles of business administration. It covers several topics including understanding the business environment and its principles.",
      focusAreas: [
        "Business administration principles",
        "Understanding business environment",
        "Major organizations and institutions",
        "Marketing and logistics",
        "Finance and human resources",
        "Production management"
      ],
      skills: [
        "Business management",
        "Marketing strategies",
        "Financial analysis",
        "International trade operations"
      ]
    },
  ];

  const tracks = [
    {
      icon: BookOpen,
      title: "French Track",
      description: "Study French language, literature, and civilization with opportunities to specialize in translation, information systems, or international trade.",
      languages: ["French Language", "French Civilization", "French Literature", "Professional French"],
    },
    {
      icon: Globe,
      title: "English Track",
      description: "Master English language and explore Anglo-Saxon cultures while preparing for careers in global communication and business.",
      languages: ["English Language", "English Civilization", "British & American Culture", "Business English"],
    },
    {
      icon: GraduationCap,
      title: "Arabic Track (for non-native speakers)",
      description: "Comprehensive Arabic language program designed for international students to achieve fluency and cultural understanding.",
      languages: ["Modern Standard Arabic", "Arabic Culture", "Arabic Literature", "Arabic for Business"],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Program Structure</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Explore our language tracks and specialization majors designed to prepare you for success in the global job market.
          </p>
        </div>
      </section>

      {/* Language Tracks */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Language Tracks
            </h2>
            <p className="text-lg text-gray-600">
              Choose your primary language track during the first two years
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tracks.map((track, index) => {
              const Icon = track.icon;
              return (
                <Card key={index} className="hover:shadow-xl transition-shadow">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl">{track.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{track.description}</p>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2 text-sm">Core Subjects:</h4>
                      <div className="flex flex-wrap gap-2">
                        {track.languages.map((lang, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                          >
                            {lang}
                          </span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-8 p-6 bg-blue-50 rounded-lg">
            <h3 className="font-bold text-gray-900 mb-3">Foundation Years (Years 1 & 2)</h3>
            <p className="text-gray-700 mb-2">
              During the first two years, all students study:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>General courses in French, English, and Arabic languages</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Civilizations of different countries</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                <span>Interdisciplinary subjects: marketing, international relations, and law</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Specialization Majors */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Specialization Majors
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Starting from the third year, students specialize in one of three majors
            </p>
          </div>

          <div className="space-y-8">
            {majors.map((major, index) => {
              const Icon = major.icon;
              const colorClasses = {
                blue: "from-blue-600 to-blue-700 bg-blue-100 text-blue-700",
                green: "from-green-600 to-green-700 bg-green-100 text-green-700",
                orange: "from-orange-600 to-orange-700 bg-orange-100 text-orange-700"
              };
              const colors = colorClasses[major.color as keyof typeof colorClasses];
              
              return (
                <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="md:flex">
                    <div className={`md:w-1/3 bg-gradient-to-br ${colors.split(' ').slice(0, 2).join(' ')} p-8 flex flex-col items-center justify-center text-white`}>
                      <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4">
                        <Icon className="w-10 h-10" />
                      </div>
                      <h3 className="text-2xl font-bold text-center">{major.title}</h3>
                    </div>
                    <div className="md:w-2/3 p-8">
                      <p className="text-gray-600 mb-6 text-lg">{major.description}</p>
                      
                      <div className="mb-6">
                        <h4 className="font-bold text-gray-900 mb-3">Focus Areas:</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {major.focusAreas.map((area, idx) => (
                            <div key={idx} className="flex items-start">
                              <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                              <span className="text-gray-700 text-sm">{area}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-bold text-gray-900 mb-3">Key Skills:</h4>
                        <div className="flex flex-wrap gap-2">
                          {major.skills.map((skill, idx) => (
                            <span
                              key={idx}
                              className={`px-3 py-1 ${colors.split(' ').slice(2).join(' ')} rounded-full text-sm font-medium`}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Program Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Program?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center border-t-4 border-t-blue-600">
              <CardHeader>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle>Modern Curriculum</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Courses similar to French universities using the credit hour system, facilitating international student exchange.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-t-4 border-t-blue-600">
              <CardHeader>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle>Practical Training</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Compulsory practical training in various institutions helps students enter the job market more easily.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-t-4 border-t-blue-600">
              <CardHeader>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle>Graduation Project</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Apply knowledge through real-world projects that prepare you for postgraduate studies and careers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join the Applied Languages Program and gain the skills needed for success in the global marketplace.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors">
              Apply Now
            </button>
            <button className="px-8 py-3 border-2 border-white text-white rounded-lg font-medium hover:bg-white/10 transition-colors">
              Contact Admissions
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
