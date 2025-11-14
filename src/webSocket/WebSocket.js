import React, { useState, useEffect } from 'react'
import Cookie from 'cookie-universal'
import { EventSourcePolyfill } from 'event-source-polyfill'
import { BASE_URL } from '../Api/Api'
import { useNavigate } from 'react-router-dom'

import { useSoketAuctionContext } from '../utils/SoketContext'

const SSEComponent = () => {
  const [messages, setMessages] = useState([])
  const cookie = Cookie()
  const token = cookie.get('token')
  const nav = useNavigate()
  const {setSoketAucConData}=useSoketAuctionContext()

  useEffect(() => {
    const createEventSource = () =>
      new EventSourcePolyfill(`${BASE_URL}/api/sessions/connect`, {
        headers: {
          Authorization: `Bearer ${token}`
        },
        heartbeatTimeout: 240000
      })

    let eventSource = createEventSource()

    const reconnect = () => {
      console.warn('Reconnecting in 5 seconds...')
      setTimeout(() => {
        eventSource = createEventSource()
        setupListeners(eventSource)
      }, 5000)
    }

    const setupListeners = (source) => {
      source.onopen = () => console.log('Connected to SSE server')

      source.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data)
          console.log('Message received:', message)
          setMessages((prevMessages) => [...prevMessages, message])
          setSoketAucConData(message)
        } catch (error) {
          console.error('Error parsing message:', error)
        }
      }

      source.onerror = (error) => {
        console.error('SSE Error:', error)

        if (error?.status === 401 || error?.status === 403) {
          console.warn('Authorization error. Closing connection.')
      
          cookie.remove('token')
          cookie.remove('activeLink')
          cookie.remove('permissions')
          cookie.remove('isSuperAdmin')
          cookie.remove('username')
          nav('/')
          source.close()
        } else {
          source.close()
          reconnect()
        }
      }
    }

    setupListeners(eventSource)

    return () => {
      console.log('Closing SSE connection')
      eventSource.close()
    }
  }, [token])

  return (
    <div>
      
    </div>
  )
}

export default SSEComponent
