import React from 'react'
import Fighting from '../../Images/Image/Fighting.avif' 
import Uses from '../../Images/Image/Uses.avif'
import Email from '../../Images/Image/Email.avif'
function Copilot() {
    return (
        <div className="container-fluid impact">
            {/* <div className=""> */}
                    <h1 className='text-start my-4'>Explore more about AI and Copilot</h1>
                <div class="row row-cols-1 row-cols-md-3  g-4">
                    <div class="col">
                        <div class="card h-100">
                            <img src={Fighting} class="card-img-top" alt="..." />
                            <div class="card-body">
                                <h5 class="card-title text-start">Fighting deepfakes and disinformation</h5>
                                <p class="card-text text-start">Microsoft is developing tools and practices to help identify AI-manipulated content−and bring more transparency to digital media.</p>
                                <button className='btn btn-primary '>Learn how to spot deepfakes</button>
                            </div>
                            
                        </div>
                    </div>
                    <div class="col">
                        <div class="card h-100">
                            <img src={Uses} class="card-img-top" alt="..." />
                            <div class="card-body">
                                <h5 class="card-title text-start">Get creative with Copilot</h5>
                                <p class="card-text text-start">From baking to business marketing, here’s a look at nine clever ways people are tackling their days with AI.</p>
                                <button className='btn btn-primary '>Learn how to spot deepfakes</button>
                            </div>
                            
                        </div>
                    </div>
                    <div class="col">
                        <div class="card h-100">
                            <img src={Email} class="card-img-top" alt="..." />
                            <div class="card-body">
                                <h5 class="card-title text-start">Tame your inbox with AI</h5>
                                <p class="card-text text-start">Combat email overload with Copilot in Outlook. Discover how it can summarize email threads, highlight key action items, write first drafts, and more.</p>
                                <button className='btn btn-primary '>Learn how to spot deepfakes</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        // </div>
    )
}

export default Copilot
