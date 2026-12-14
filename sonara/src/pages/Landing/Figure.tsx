
import SoundGraph from './ui/Sound';

const Figure = () => {
    return(
        <>
            <section className='py-15 px-10'>
                <div className="grid grid-cols-1 lg:grid-cols-2 place-items-center">
                    <div className="p-5">
                        {/* Sound graph */}
                        <SoundGraph/>
                    </div>
                    <div className="p-5 max-lg:text-center">
                        <h2>Emotional Frequency</h2>
                        <p className="p-muted">See your inner states as abstract data. Sonara analysis the pitch, pace, and vocabulary of your entries to map your emotional orbit.</p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Figure;