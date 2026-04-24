import { Navigation, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Slide } from "react-awesome-reveal";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import heroBlog from '../../api/heroBlogs'
import { Link } from 'react-router-dom'


const Hero2 = (props) => {
    return (

        <section className="wpo-hero-slider">
            <div className="swiper-container">
                <div className="swiper-wrapper">
                    <Swiper
                        modules={[Navigation, A11y]}
                        spaceBetween={0}
                        slidesPerView={1}
                        loop
                        speed={1800}
                        parallax
                        navigation
                    >

                        {heroBlog.slice(4, 6).map((blog, bitem) => (
                            <SwiperSlide key={bitem}>
                                <div className="swiper-slide" style={{ backgroundImage: `url(${blog.screens})` }}>
                                    <div className="slide-inner slide-bg-image"
                                        data-background="assets/images/slider/slide-1.jpg">
                                        <div className="slide-content">
                                            <div data-swiper-parallax="300" className="slide-title">
                                                <h2><Link to={`/hero-blog-single/${blog.slug}`}>{blog.title}</Link></h2>
                                            </div>
                                            <div data-swiper-parallax="400" className="slide-text">
                                                <p>{blog.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="thumb">{blog.thumb}</div>
                                </div>
                            </SwiperSlide>
                        ))}

                        ...
                    </Swiper>


                </div>
            </div>
        </section>
    )
}

export default Hero2;