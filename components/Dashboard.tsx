'use client'

import { useState, useEffect } from 'react'

interface Subreddit {
    id: number
    name: string
}

interface Subscriber {
    id: number
    email: string
}

export default function Dashboard() {
    const [subreddits, setSubreddits] = useState<Subreddit[]>([])
    const [subscribers, setSubscribers] = useState<Subscriber[]>([])
    const [newSubreddit, setNewSubreddit] = useState('')
    const [newEmail, setNewEmail] = useState('')

    useEffect(() => {
        fetchSubreddits()
        fetchSubscribers()
    }, [])

    const fetchSubreddits = async () => {
        const res = await fetch('/api/subreddits')
        const data = await res.json()
        setSubreddits(data)
    }

    const fetchSubscribers = async () => {
        const res = await fetch('/api/subscribers')
        const data = await res.json()
        setSubscribers(data)
    }

    const addSubreddit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!newSubreddit) return
        await fetch('/api/subreddits', {
            method: 'POST',
            body: JSON.stringify({ name: newSubreddit }),
        })
        setNewSubreddit('')
        fetchSubreddits()
    }

    const deleteSubreddit = async (id: number) => {
        await fetch(`/api/subreddits?id=${id}`, { method: 'DELETE' })
        fetchSubreddits()
    }

    const addSubscriber = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!newEmail) return
        await fetch('/api/subscribers', {
            method: 'POST',
            body: JSON.stringify({ email: newEmail }),
        })
        setNewEmail('')
        fetchSubscribers()
    }

    const deleteSubscriber = async (id: number) => {
        await fetch(`/api/subscribers?id=${id}`, { method: 'DELETE' })
        fetchSubscribers()
    }

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">Stock Suggestions Manager</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Subreddits Section */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4 text-gray-700 dark:text-gray-200">Subreddits to Monitor</h2>
                    <form onSubmit={addSubreddit} className="flex gap-2 mb-4">
                        <input
                            type="text"
                            value={newSubreddit}
                            onChange={(e) => setNewSubreddit(e.target.value)}
                            placeholder="e.g. wallstreetbets"
                            className="flex-1 p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                            Add
                        </button>
                    </form>
                    <ul className="space-y-2">
                        {subreddits.map((sub) => (
                            <li key={sub.id} className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-700 rounded">
                                <span className="dark:text-gray-200">r/{sub.name}</span>
                                <button
                                    onClick={() => deleteSubreddit(sub.id)}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Subscribers Section */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4 text-gray-700 dark:text-gray-200">Newsletter Subscribers</h2>
                    <form onSubmit={addSubscriber} className="flex gap-2 mb-4">
                        <input
                            type="email"
                            value={newEmail}
                            onChange={(e) => setNewEmail(e.target.value)}
                            placeholder="email@example.com"
                            className="flex-1 p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        />
                        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                            Add
                        </button>
                    </form>
                    <ul className="space-y-2">
                        {subscribers.map((sub) => (
                            <li key={sub.id} className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-700 rounded">
                                <span className="dark:text-gray-200">{sub.email}</span>
                                <button
                                    onClick={() => deleteSubscriber(sub.id)}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}
