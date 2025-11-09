import React from 'react'
import Explorebtn from '../components/ui/Explorebtn'
import EventCard from '../components/ui/EventCard'
import { events } from '../lib/constants.ts'

const page = () => {

 
  return (
 <section className="">
        <h1 className="text-center">
          Developer Community Hub
        </h1>
        <p className="text-center mt-4">
          Join our thriving developer community and participate in exciting hackathons! Build innovative solutions, collaborate with fellow developers, and showcase your skills in our monthly coding challenges and hackathon events.
        </p>
  <Explorebtn />
  <div className='mt-20 space-y-7'>
<h3>Feature event</h3>
<ul className="events">
    {events.map((event) => {
        return (
            <li key={event.title}> 
                <EventCard {...event} />
            </li>
        );
    })}
</ul>

  </div>
    </section>


  )
}

export default page