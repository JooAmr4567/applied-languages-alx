import { Calendar, Newspaper, Clock, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function NewsEventsPage() {
  const news = [
    {
      title: "New Language Lab Opens",
      date: "March 5, 2026",
      category: "Facilities",
      image: "https://images.unsplash.com/photo-1758270704787-615782711641?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5ndWFnZSUyMGNsYXNzcm9vbSUyMGNvbW11bmljYXRpb258ZW58MXx8fHwxNzcyOTc2MzMzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "The Faculty is proud to announce the opening of our new state-of-the-art language learning laboratory. Equipped with the latest technology for language acquisition, including AI-powered conversation practice and immersive virtual reality experiences.",
    },
    {
      title: "International Conference Announcement",
      date: "March 3, 2026",
      category: "Academic",
      image: "https://images.unsplash.com/photo-1771911650735-b471e85e8b17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhdWRpdG9yaXVtJTIwbGVjdHVyZSUyMGhhbGx8ZW58MXx8fHwxNzcyOTc2MzM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Save the date for our Annual International Conference on Linguistics and Communication, scheduled for May 15-17, 2026. The conference will feature keynote speakers from leading universities worldwide and showcase cutting-edge research in language studies.",
    },
    {
      title: "Student Exchange Program Success",
      date: "February 28, 2026",
      category: "Student Life",
      image: "https://images.unsplash.com/photo-1758270704025-0e1a1793e1ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjBzdHVkeWluZyUyMGdyb3VwfGVufDF8fHx8MTc3Mjk3NjMzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "This academic year saw record participation in our international exchange programs, with over 100 students studying at partner universities in Europe, Asia, and the Americas. The experiences have enriched their academic journey and cultural understanding.",
    },
    {
      title: "Faculty Research Grant Awarded",
      date: "February 20, 2026",
      category: "Research",
      image: "https://images.unsplash.com/photo-1566314748815-2ff5db8edf2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMGxpYnJhcnklMjBzaGVsdmVzJTIwYWNhZGVtaWN8ZW58MXx8fHwxNzcyOTc2MzM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Dr. Sarah Johnson from the Linguistics department has been awarded a prestigious research grant to study multilingual language acquisition in digital environments. The three-year project will advance our understanding of modern language learning.",
    },
    {
      title: "New Partnership with Global Translation Agency",
      date: "February 15, 2026",
      category: "Partnerships",
      image: "https://images.unsplash.com/photo-1629348879298-d8fd280d8ee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwbGlicmFyeSUyMGludGVyaW9yJTIwc3R1ZGVudHN8ZW58MXx8fHwxNzcyOTc2MzMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "The Faculty has established a partnership with TransGlobal Inc., providing internship opportunities for our Translation and Interpretation students and access to real-world translation projects and professional development.",
    },
    {
      title: "Alumni Success Story: Digital Media Entrepreneur",
      date: "February 10, 2026",
      category: "Alumni",
      image: "https://images.unsplash.com/photo-1760131556605-7f2e63d00385?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB1bml2ZXJzaXR5JTIwY2FtcHVzJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzcyODcwNTUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Alumni spotlight on Maria Rodriguez (Class of 2020), who recently launched a successful multilingual content creation agency serving international clients. She credits the Communication program for her entrepreneurial success.",
    },
  ];

  const events = [
    {
      date: "MAR 15",
      title: "Career Fair 2026",
      time: "10:00 AM - 4:00 PM",
      location: "Main Auditorium",
      description: "Meet with employers from international organizations, media companies, and translation agencies seeking talented graduates.",
      category: "Career Development",
    },
    {
      date: "MAR 22",
      title: "Guest Lecture: Digital Communication Trends",
      time: "2:00 PM - 3:30 PM",
      location: "Lecture Hall A",
      description: "Industry expert John Smith will discuss emerging trends in digital communication and social media strategies for global brands.",
      category: "Academic",
    },
    {
      date: "APR 5",
      title: "Language Week Celebration",
      time: "All Day",
      location: "Campus Wide",
      description: "Join us for a week-long celebration of languages and cultures with workshops, performances, food festivals, and cultural exhibitions.",
      category: "Cultural",
    },
    {
      date: "APR 12",
      title: "Research Symposium",
      time: "9:00 AM - 5:00 PM",
      location: "Conference Center",
      description: "Annual symposium featuring student and faculty research presentations on linguistics, translation studies, and communication sciences.",
      category: "Academic",
    },
    {
      date: "APR 20",
      title: "Translation Workshop",
      time: "1:00 PM - 4:00 PM",
      location: "Room 305",
      description: "Hands-on workshop on legal translation techniques led by professional translators from the European Commission.",
      category: "Workshop",
    },
    {
      date: "MAY 3",
      title: "Study Abroad Information Session",
      time: "3:00 PM - 4:30 PM",
      location: "Student Center",
      description: "Learn about exchange opportunities and study abroad programs at our partner universities worldwide.",
      category: "Student Services",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">News & Events</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Stay updated with the latest news, announcements, and upcoming events at the Faculty of Languages and Communication.
          </p>
        </div>
      </section>

      {/* Content Tabs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="news" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
              <TabsTrigger value="news">Latest News</TabsTrigger>
              <TabsTrigger value="events">Upcoming Events</TabsTrigger>
            </TabsList>

            <TabsContent value="news">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {news.map((item, index) => (
                  <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                    <div className="aspect-video overflow-hidden">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                          {item.category}
                        </span>
                        <div className="flex items-center text-sm text-gray-500">
                          <Newspaper className="w-4 h-4 mr-1" />
                          {item.date}
                        </div>
                      </div>
                      <CardTitle className="text-xl">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">{item.description}</p>
                      <button className="mt-4 text-blue-600 hover:text-blue-700 font-medium">
                        Read More →
                      </button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="events">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {events.map((event, index) => (
                  <Card key={index} className="hover:shadow-xl transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <div className="flex-shrink-0">
                          <div className="w-20 h-20 bg-blue-600 rounded-lg flex flex-col items-center justify-center text-white">
                            <div className="text-xs font-semibold">{event.date.split(' ')[0]}</div>
                            <div className="text-3xl font-bold">{event.date.split(' ')[1]}</div>
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                              {event.category}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
                          <div className="space-y-2 mb-3">
                            <div className="flex items-center text-sm text-gray-600">
                              <Clock className="w-4 h-4 mr-2 text-blue-600" />
                              {event.time}
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                              <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                              {event.location}
                            </div>
                          </div>
                          <p className="text-gray-600 mb-4">{event.description}</p>
                          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            Register
                          </button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Calendar className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Never Miss an Event
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Subscribe to our newsletter to receive updates about upcoming events, news, and announcements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
