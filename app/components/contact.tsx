import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export function ContactSection() {
    const [form, setForm] = useState({ name: "", email: "", message: "" });

    function handleChange(e:any) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e:any) {
        e.preventDefault();
        // Handle your form submission logic here (API call or email)
        alert("Thank you! Your message has been submitted.");
        setForm({ name: "", email: "", message: "" });
    }

    return (
        <section className="bg-white mb-6" id="contact">
            <div className="container mx-auto max-w-6xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Contact Us</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Have a question or want to get in touch? We'd love to hear from you.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Contact Form */}
                    <Card>
                        <CardHeader className="bg-white pb-6">
                            <CardTitle className="text-xl text-gray-800">Send Message</CardTitle>
                        </CardHeader>
                        <CardContent className="bg-white">
                            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                                <Input
                                    placeholder="Your Name"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                    className="border-gray-300 hover:border-blue-500"
                                />
                                <Input
                                    type="email"
                                    placeholder="Your Email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                    className="border-gray-300 hover:border-blue-500"
                                />
                                <Textarea
                                    placeholder="Your Message"
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    rows={5}
                                    required
                                    className="border-gray-300 hover:border-blue-500"
                                />
                                <Button
                                    type="submit"
                                    className="w-full mt-2 bg-blue-600 border-none hover:bg-blue-700 text-white"
                                >
                                    Send Message
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    {/* Contact Information */}
                    <div className="flex flex-col gap-4">
                        {/* Address */}
                        <Card>
                            <CardContent className="flex items-start gap-4 py-6">
                                <MapPin className="text-blue-600 mt-1" size={24} />
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">Masjid Al Noor</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        123 Main Street<br />
                                        City Name, State, ZIP<br />
                                        Country
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                        {/* Phone */}
                        <Card>
                            <CardContent className="flex items-center gap-4 py-6">
                                <Phone className="text-blue-600" size={24} />
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                                    <p className="text-gray-600 text-sm">+1 (234) 567-8901</p>
                                </div>
                            </CardContent>
                        </Card>
                        {/* Email */}
                        <Card>
                            <CardContent className="flex items-center gap-4 py-6">
                                <Mail className="text-blue-600" size={24} />
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                                    <p className="text-gray-600 text-sm">contact@masjidnoor.org</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
}
