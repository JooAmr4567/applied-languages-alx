import { Link } from "react-router";
import {
  ArrowRight,
  BookOpen,
  Globe2,
  Briefcase,
  GraduationCap,
  Calendar,
  Newspaper,
} from "lucide-react";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function HomePage() {
  const tracks = [
    {
      icon: BookOpen,
      title: "French Track",
      description:
        "Study French language, culture, and civilization with specialization options",
      link: "/departments",
    },
    {
      icon: Globe2,
      title: "English Track",
      description: "Master English language and explore Anglo-Saxon cultures",
      link: "/departments",
    },
    {
      icon: GraduationCap,
      title: "Arabic Track",
      description:
        "For non-native speakers to learn Arabic language and culture",
      link: "/departments",
    },
  ];

  const news = [
    {
      title: "New Language Lab Opens",
      date: "March 5, 2026",
      description:
        "State-of-the-art language learning facility equipped with the latest technology for language acquisition.",
      image:
        "https://images.unsplash.com/photo-1758270704787-615782711641?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5ndWFnZSUyMGNsYXNzcm9vbSUyMGNvbW11bmljYXRpb258ZW58MXx8fHwxNzcyOTc2MzMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "International Conference Announcement",
      date: "March 3, 2026",
      description:
        "Annual linguistics and communication conference featuring keynote speakers from leading universities worldwide.",
      image:
        "https://images.unsplash.com/photo-1771911650735-b471e85e8b17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhdWRpdG9yaXVtJTIwbGVjdHVyZSUyMGhhbGx8ZW58MXx8fHwxNzcyOTc2MzM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      title: "Student Exchange Program Success",
      date: "February 28, 2026",
      description:
        "Over 100 students participated in our international exchange programs this year.",
      image:
        "https://images.unsplash.com/photo-1758270704025-0e1a1793e1ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjBzdHVkeWluZyUyMGdyb3VwfGVufDF8fHx8MTc3Mjk3NjMzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const events = [
    {
      date: "MAR 15",
      title: "Career Fair 2026",
      time: "10:00 AM - 4:00 PM",
      location: "Main Auditorium",
    },
    {
      date: "MAR 22",
      title: "Guest Lecture: Translation Technology",
      time: "2:00 PM - 3:30 PM",
      location: "Lecture Hall A",
    },
    {
      date: "APR 5",
      title: "Language Week Celebration",
      time: "All Day",
      location: "Campus Wide",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1760131556605-7f2e63d00385?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB1bml2ZXJzaXR5JTIwY2FtcHVzJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzcyODcwNTUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="University Campus"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex items-center justify-between">
          {/* Left Side - Text Content */}
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold text-white mb-6">
              Applied Languages Program
            </h1>

            <p className="text-xl text-blue-100 mb-8">
              Faculty of Arts - Alexandria University
            </p>

            <p className="text-lg text-blue-100 mb-10">
              Preparing students proficient in foreign languages to specialize
              in fields in demand in the job market
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                <Link to="/departments">
                  Explore Programs <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white  hover:bg-white/10">
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>

          {/* Right Side - Logo */}
          <div className="hidden md:flex justify-center items-center">
            <img
              src="/logo2.png"
              alt="Faculty of Arts logo"
              className="w-80 h-80 object-contain"
            />
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Welcome to the Applied Languages Program
            </h2>
            <p className="text-lg text-gray-600">
              The Applied Languages Program is a special fee-based program in
              the Faculty of Arts at Alexandria University, established in 2009.
              The program lasts for four years and includes three tracks:
              French, English, and Arabic for non-native speakers.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                4 Years
              </div>
              <div className="text-gray-600">Program Duration</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                3 Tracks
              </div>
              <div className="text-gray-600">Language Tracks</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                3 Majors
              </div>
              <div className="text-gray-600">Specialization Options</div>
            </div>
          </div>
        </div>
      </section>

      {/* Language Tracks Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Language Tracks
            </h2>
            <p className="text-lg text-gray-600">
              Choose from three specialized language tracks
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tracks.map((track, index) => {
              const Icon = track.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <CardTitle>{track.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{track.description}</p>
                    <Link
                      to={track.link}
                      className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center"
                    >
                      Learn More <ArrowRight className="ml-1 w-4 h-4" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Majors Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Specialization Majors
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Starting from the third year, students specialize in one of three
              majors designed to prepare them for in-demand careers in the era
              of globalization
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow border-t-4 border-t-blue-600">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>Translation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Master translation skills for texts in politics, media, film
                  subtitling, and website translation using modern technological
                  tools.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-t-4 border-t-blue-600">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Globe2 className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>Information & Communication</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Develop, manage, and improve information systems while
                  studying the role of organizations in utilizing information
                  heritage.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-t-4 border-t-blue-600">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Briefcase className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>International Trade</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Learn business administration principles covering marketing,
                  logistics, finance, human resources, and production for global
                  markets.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg">
              <Link to="/departments">
                View All Majors <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Latest News
              </h2>
              <p className="text-lg text-gray-600">
                Stay updated with our recent announcements
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/news-events">View All</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="aspect-video overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <Newspaper className="w-4 h-4 mr-1" />
                    {item.date}
                  </div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Upcoming Events
              </h2>
              <p className="text-lg text-gray-600">
                Join us for these exciting events
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/news-events">View Calendar</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((event, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 text-center">
                      <div className="w-16 h-16 bg-blue-600 rounded-lg flex flex-col items-center justify-center text-white">
                        <div className="text-xs font-semibold">
                          {event.date.split(" ")[0]}
                        </div>
                        <div className="text-2xl font-bold">
                          {event.date.split(" ")[1]}
                        </div>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 mb-2">
                        {event.title}
                      </h3>
                      <div className="text-sm text-gray-600 space-y-1">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2 text-blue-600" />
                          {event.time}
                        </div>
                        <div className="flex items-center">
                          <svg
                            className="w-4 h-4 mr-2 text-blue-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                          {event.location}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
