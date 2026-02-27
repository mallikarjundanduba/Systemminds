
import React, { useEffect, useRef, useState } from 'react';
import { Box, Container, Typography, Paper, Stack, Button } from '@mui/material';
import ArticleIcon from '@mui/icons-material/Article';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import CodeIcon from '@mui/icons-material/Code';
import PersonIcon from '@mui/icons-material/Person';
import whoweareBg from '../assets/img/whoweare-bg.png';

const useOnScreen = (options) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setVisible(true);
                observer.disconnect(); // Animate only once
            }
        }, options);

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, [ref, options]);

    return [ref, visible];
};

const WhoWeAre = () => {
    const [titleRef, titleVisible] = useOnScreen({ threshold: 0.1 });
    const [listRef, listVisible] = useOnScreen({ threshold: 0.1 });
    const [cardRef, cardVisible] = useOnScreen({ threshold: 0.1 });

    const features = [
        {
            id: "01.",
            title: "AI Resume Scoring",
            icon: <ArticleIcon sx={{ fontSize: 30, color: '#FFB400' }} />, // Yellowish
            color: '#FFB400'
        },
        {
            id: "02.",
            title: "Proctored Mock Tests",
            icon: <AssignmentTurnedInIcon sx={{ fontSize: 30, color: '#FF4D4D' }} />, // Reddish
            color: '#FF4D4D'
        },
        {
            id: "03.",
            title: "Real-time Coding",
            icon: <CodeIcon sx={{ fontSize: 30, color: '#33D9B2' }} />, // Teal/Green
            color: '#33D9B2'
        },
        {
            id: "04.",
            title: "Expert Mentorship",
            icon: <PersonIcon sx={{ fontSize: 30, color: '#5B50FF' }} />, // Primary Blue
            color: '#5B50FF'
        }
    ];

    return (
        <Box component="section" sx={{ py: { xs: 6, md: 8 }, bgcolor: 'transparent' }}>
            <Container maxWidth={false} sx={{ width: '95%', maxWidth: '1400px' }}>
                <Typography
                    ref={titleRef}
                    variant="h3"
                    component="h2"
                    className={`fade-in-section ${titleVisible ? 'is-visible' : ''}`}
                    sx={{
                        fontWeight: 800,
                        mb: 6,
                        color: '#1a1b41',
                        textAlign: { xs: 'center', md: 'left' },
                        fontSize: { xs: '2rem', md: '3rem' }
                    }}
                >
                    Who We Are
                </Typography>

                <Stack
                    direction={{ xs: 'column', md: 'row' }}
                    spacing={4}
                    alignItems="center"
                    sx={{ width: '100%' }}
                >
                    {/* Left Column: Feature List */}
                    <Box sx={{ flex: { md: 5 }, width: '100%' }}>
                        <Stack spacing={2} ref={listRef}>
                            {features.map((feature, index) => (
                                <Box
                                    key={feature.id}
                                    className={`fade-in-section ${listVisible ? 'is-visible' : ''}`}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 3,
                                        mb: 1,
                                        transitionDelay: `${index * 200}ms` // Stagger effect
                                    }}
                                >
                                    {/* Number Styling */}
                                    <Typography
                                        variant="h4"
                                        sx={{
                                            fontWeight: 800,
                                            color: '#5B50FF',
                                            minWidth: '50px',
                                            fontSize: { xs: '1.5rem', md: '2rem' }
                                        }}
                                    >
                                        {feature.id}
                                    </Typography>

                                    {/* Card Styling */}
                                    <Paper
                                        elevation={0}
                                        sx={{
                                            p: 2.5,
                                            flexGrow: 1,
                                            display: 'flex',
                                            alignItems: 'center',
                                            borderRadius: '16px',
                                            bgcolor: '#fff',
                                            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                                            border: '1px solid transparent',
                                            transition: 'all 0.3s ease',
                                            '&:hover': {
                                                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                                                transform: 'translateY(-2px)',
                                                borderColor: 'rgba(91, 80, 255, 0.1)'
                                            }
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                width: 56,
                                                height: 56,
                                                borderRadius: '12px',
                                                bgcolor: `${feature.color}15`, // 15% opacity
                                                mr: 2.5
                                            }}
                                        >
                                            {feature.icon}
                                        </Box>
                                        <Box>
                                            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a1b41', lineHeight: 1.2, mb: 0.5, fontSize: { xs: '1rem', md: '1.25rem' } }}>
                                                {feature.title}
                                            </Typography>
                                            <Typography variant="caption" sx={{ color: '#888', fontWeight: 500, fontSize: { xs: '0.7rem', md: '0.75rem' } }}>
                                                Top Rated Feature
                                            </Typography>
                                        </Box>
                                    </Paper>
                                </Box>
                            ))}

                            <Box sx={{ mt: 2 }}>
                                <Typography
                                    component="a"
                                    href="#"
                                    sx={{
                                        color: '#1a1b41',
                                        fontWeight: 700,
                                        textDecoration: 'underline',
                                        cursor: 'pointer',
                                        '&:hover': { color: '#5B50FF' }
                                    }}
                                >
                                    View All Features
                                </Typography>
                            </Box>
                        </Stack>
                    </Box>

                    {/* Right Column: Main Content Card */}
                    <Box sx={{ flex: { md: 7 }, width: '100%' }}>
                        <Box
                            ref={cardRef}
                            className={`fade-in-section ${cardVisible ? 'is-visible' : ''}`}
                            sx={{
                                width: '100%',
                                height: { xs: 'auto', md: '500px' },
                                position: 'relative',
                                borderRadius: '32px',
                                overflow: 'hidden',
                                backgroundColor: '#fff',
                                backgroundImage: `url(${whoweareBg})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'right center', // Focus on tablet/coffee
                                display: 'flex',
                                alignItems: 'center',
                                boxShadow: '0 20px 80px rgba(0,0,0,0.1)',
                            }}
                        >
                            {/* Soft gradient overlay to ensure text readability on the left side */}
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '60%',
                                    height: '100%',
                                    background: 'linear-gradient(to right, rgba(255,255,255,0.95), rgba(255,255,255,0))',
                                    zIndex: 1
                                }}
                            />

                            <Box sx={{ position: 'relative', zIndex: 2, p: { xs: 4, md: 8 }, maxWidth: { xs: '100%', md: '60%' }, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <Typography
                                    variant="h3"
                                    component="h3"
                                    sx={{
                                        fontWeight: 800,
                                        color: '#1a1b41',
                                        mb: 3,
                                        lineHeight: 1.2,
                                        fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.5rem' }
                                    }}
                                >
                                    Bridging the Gap Between Ambition and Achievement.
                                </Typography>
                                <Typography
                                    variant="body1"
                                    sx={{
                                        color: '#555',
                                        mb: 5,
                                        lineHeight: 1.6,
                                        fontSize: { xs: '0.95rem', md: '1.05rem' },
                                        maxWidth: '90%'
                                    }}
                                >
                                    Our AI-driven platform and expert mentorship provide the tools you need to master interviews, refine your skills, and secure your dream role.
                                </Typography>

                                <Stack direction="row" spacing={2}>
                                    <Button
                                        variant="contained"
                                        sx={{
                                            bgcolor: '#5B50FF',
                                            color: '#fff',
                                            px: 4,
                                            py: 1.5,
                                            borderRadius: '12px',
                                            textTransform: 'none',
                                            fontWeight: 600,
                                            boxShadow: '0 8px 20px rgba(91, 80, 255, 0.3)',
                                            '&:hover': { bgcolor: '#4a40d4' }
                                        }}
                                    >
                                        Contact Us
                                    </Button>
                                    <Button
                                        variant="outlined"
                                        sx={{
                                            color: '#5B50FF',
                                            borderColor: '#5B50FF',
                                            borderWidth: '2px',
                                            px: 4,
                                            py: 1.5,
                                            borderRadius: '12px',
                                            textTransform: 'none',
                                            fontWeight: 600,
                                            '&:hover': { borderWidth: '2px', bgcolor: 'rgba(91, 80, 255, 0.05)' }
                                        }}
                                    >
                                        Learn More
                                    </Button>
                                </Stack>
                            </Box>
                        </Box>
                    </Box>
                </Stack>
            </Container>
        </Box>
    );
};

export default WhoWeAre;
