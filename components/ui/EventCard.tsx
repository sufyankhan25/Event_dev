import Link from "next/link";
import Image from "next/image";

interface Props {
    title: string;
    image: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

const EventCard = ({ title, image, slug, location, date, time }: Props) => {  
    return (
        <Link href={`/events/${slug}`} className="event-card">  
            <Image src={image} alt={title} width={410} height={300} className="poster" />  
            
            <div className="card-content">
                <p className="title">{title}</p>

                <div className="flex flex-row gap-2 items-center">  
                    <Image src="/icons/pin.svg" alt="location" width={14} height={14} />  
                    <p className="text-sm">{location}</p>  
                </div>  

                <div className="datetime flex justify-between mt-2">  
                    <div className="flex items-center gap-2">  
                        <Image src="/icons/calendar.svg" alt="date" width={14} height={14} />  
                        <p className="text-sm">{date}</p>  
                    </div>  
                    <div className="flex items-center gap-2">  
                        <Image src="/icons/clock.svg" alt="time" width={14} height={14} />  
                        <p className="text-sm">{time}</p>  
                    </div>  
                </div>  
            </div>
        </Link>
    );
}

export default EventCard;