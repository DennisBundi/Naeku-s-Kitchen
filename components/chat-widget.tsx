"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Phone, Clock, Send, User, Bot } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type Message = {
    id: string
    role: "bot" | "user"
    content: string | React.ReactNode
}

type UserData = {
    name: string
    phone: string
    message: string
}

export function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false)
    const [input, setInput] = useState("")
    const [step, setStep] = useState<"initial" | "name" | "phone" | "message" | "options" | "end">("initial")
    const [userData, setUserData] = useState<UserData>({ name: "", phone: "", message: "" })
    const [messages, setMessages] = useState<Message[]>([
        {
            id: "1",
            role: "bot",
            content: "Hello! 👋 Welcome to Naeku's Kitchen. I can help you place an order or answer your questions."
        }
    ])
    const scrollRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: "smooth" })
        }
    }, [messages])

    const handleOpen = () => setIsOpen(true)
    const handleClose = () => setIsOpen(false)

    const addMessage = (role: "bot" | "user", content: string | React.ReactNode) => {
        setMessages(prev => [...prev, { id: Math.random().toString(), role, content }])
    }

    const handleStart = () => {
        setStep("name")
        addMessage("bot", "To get started, may I have your name please?")
    }

    const handleSend = () => {
        if (!input.trim()) return

        addMessage("user", input)
        const value = input
        setInput("")

        // Process input based on current step
        setTimeout(() => {
            switch (step) {
                case "name":
                    setUserData(prev => ({ ...prev, name: value }))
                    setStep("phone")
                    addMessage("bot", `Nice to meet you, ${value}! What is your phone number so we can reach you?`)
                    break
                case "phone":
                    setUserData(prev => ({ ...prev, phone: value }))
                    setStep("message")
                    addMessage("bot", "Got it. How can we help you today?")
                    break
                case "message":
                    setUserData(prev => ({ ...prev, message: value }))
                    setStep("options")
                    addMessage("bot", "Thanks for sharing. How would you like to proceed?")
                    break
            }
        }, 500)
    }

    const handleOptionSelect = (option: "call" | "wait") => {
        if (option === "call") {
            window.location.href = "tel:+254723320742"
        } else {
            setStep("end")
            addMessage("user", "I'll wait for a response.")
            setTimeout(() => {
                addMessage("bot", "Understood. Our team has received your request and will contact you shortly via phone/WhatsApp. Thank you!")
            }, 500)
        }
    }

    return (
        <>
            {/* Floating Button */}
            {!isOpen && (
                <Button
                    onClick={handleOpen}
                    className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50 animate-bounce bg-[#7a0000] hover:bg-[#5a0000]"
                    size="icon"
                >
                    <MessageCircle className="h-8 w-8" />
                    <span className="sr-only">Open Chat</span>
                </Button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <Card className="fixed bottom-6 right-6 w-[350px] h-[500px] shadow-2xl z-50 flex flex-col animate-in slide-in-from-bottom-10 fade-in duration-300 border-primary/20">
                    <CardHeader className="bg-[#7a0000] text-white p-4 rounded-t-lg flex flex-row items-center justify-between space-y-0 shrink-0">
                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <Avatar className="h-8 w-8 border-2 border-white/50">
                                    <AvatarImage src="/placeholder-avatar.jpg" />
                                    <AvatarFallback className="bg-white text-[#7a0000]">NK</AvatarFallback>
                                </Avatar>
                                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-400 border-2 border-[#7a0000]"></span>
                            </div>
                            <div>
                                <CardTitle className="text-sm font-bold">Naeku's Kitchen</CardTitle>
                                <p className="text-xs text-white/80">Online</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" onClick={handleClose} className="h-8 w-8 text-white hover:bg-white/20">
                            <X className="h-5 w-5" />
                        </Button>
                    </CardHeader>

                    <CardContent className="flex-1 p-4 overflow-hidden bg-muted/10">
                        <ScrollArea className="h-full pr-4">
                            <div className="flex flex-col gap-4 pb-4">
                                {messages.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                                    >
                                        {msg.role === "bot" && (
                                            <Avatar className="h-8 w-8 shrink-0">
                                                <AvatarFallback className="bg-[#7a0000] text-white text-xs">NK</AvatarFallback>
                                            </Avatar>
                                        )}
                                        {msg.role === "user" && (
                                            <Avatar className="h-8 w-8 shrink-0">
                                                <AvatarFallback className="bg-muted text-muted-foreground"><User className="h-4 w-4" /></AvatarFallback>
                                            </Avatar>
                                        )}
                                        <div
                                            className={`rounded-lg p-3 text-sm max-w-[80%] ${msg.role === "user"
                                                ? "bg-[#7a0000] text-white"
                                                : "bg-white border shadow-sm text-foreground"
                                                }`}
                                        >
                                            {msg.content}
                                        </div>
                                    </div>
                                ))}

                                {step === "initial" && messages.length === 1 && (
                                    <div className="flex justify-center mt-4">
                                        <Button onClick={handleStart} size="sm" className="bg-[#7a0000] hover:bg-[#5a0000]">
                                            Start Chat
                                        </Button>
                                    </div>
                                )}

                                {step === "options" && messages[messages.length - 1].role === "bot" && (
                                    <div className="flex flex-col gap-2 mt-2 ml-10 max-w-[80%]">
                                        <Button
                                            variant="outline"
                                            className="justify-start gap-2 h-auto py-2 bg-white hover:bg-green-50 hover:border-green-200 hover:text-green-700"
                                            onClick={() => handleOptionSelect("call")}
                                        >
                                            <Phone className="h-4 w-4" />
                                            <div className="text-left">
                                                <div className="font-semibold">Call Now</div>
                                                <div className="text-[10px] opacity-70">Speak immediately</div>
                                            </div>
                                        </Button>
                                        <Button
                                            variant="outline"
                                            className="justify-start gap-2 h-auto py-2 bg-white hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700"
                                            onClick={() => handleOptionSelect("wait")}
                                        >
                                            <Clock className="h-4 w-4" />
                                            <div className="text-left">
                                                <div className="font-semibold">Wait for Response</div>
                                                <div className="text-[10px] opacity-70">Reply in ~30 mins</div>
                                            </div>
                                        </Button>
                                    </div>
                                )}
                                <div ref={scrollRef} />
                            </div>
                        </ScrollArea>
                    </CardContent>

                    <CardFooter className="p-3 bg-background border-t">
                        <form
                            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                            className="flex w-full gap-2"
                        >
                            <Input
                                placeholder={
                                    step === "name" ? "Type your name..." :
                                        step === "phone" ? "Type your phone..." :
                                            step === "message" ? "Type your message..." :
                                                "Type a message..."
                                }
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                disabled={step === "initial" || step === "options" || step === "end"}
                                className="flex-1"
                            />
                            <Button
                                type="submit"
                                size="icon"
                                disabled={!input.trim() || step === "initial" || step === "options" || step === "end"}
                                className="bg-[#7a0000] hover:bg-[#5a0000]"
                            >
                                <Send className="h-4 w-4" />
                            </Button>
                        </form>
                    </CardFooter>
                </Card>
            )}
        </>
    )
}
