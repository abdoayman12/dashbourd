import { ExpandMore } from '@mui/icons-material';
import { Accordion, AccordionDetails, AccordionSummary, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import HeaderPage from '../../headerPage';

function Faq() {
    const [expanded, setExpanded] = useState(false);

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };
    return (
    <Stack gap={2}>
        <HeaderPage title='FAQ' subtitle='Frequently Asked Questions Page'/>
        <Accordion defaultExpanded  onChange={handleChange('panel1')}>
            <AccordionSummary
                expandIcon={<ExpandMore />}
                aria-controls="panel1bh-content"
                id="panel1bh-header"
                >
                <Typography component="span" sx={{ width: '33%', flexShrink: 0 }}>
                    General settings
                </Typography>
                <Typography component="span" sx={{ color: 'text.secondary' }}>
                    I am an accordion
                </Typography>
            </AccordionSummary>
            <AccordionDetails>
                <Typography>
                    Nulla facilisi. Phasellus sollicitudin nulla et quam mattis feugiat.
                    Aliquam eget maximus est, id dignissim quam.
                </Typography>
            </AccordionDetails>
        </Accordion>
        <Accordion expanded={
            // @ts-ignore
            expanded === 'panel2'} onChange={handleChange('panel2')}>
            <AccordionSummary
                expandIcon={<ExpandMore />}
                aria-controls="panel1bh-content"
                id="panel1bh-header"
                >
                <Typography component="span" sx={{ width: '33%', flexShrink: 0 }}>
                    user
                </Typography>
                <Typography component="span" sx={{ color: 'text.secondary' }}>
                    You are currently not an owner
                </Typography>
            </AccordionSummary>
                <AccordionDetails>
                    <Typography>
                        Donec placerat, lectus sed mattis semper, neque lectus feugiat lectus,
                        varius pulvinar diam eros in elit. Pellentesque convallis laoreet
                    </Typography>
                </AccordionDetails>
        </Accordion>
        <Accordion expanded={
            // @ts-ignore
            expanded === 'panel3'} onChange={handleChange('panel3')}>
            <AccordionSummary
                expandIcon={<ExpandMore />}
                aria-controls="panel1bh-content"
                id="panel1bh-header"
                >
                <Typography component="span" sx={{ width: '33%', flexShrink: 0 }}>
                    admine
                </Typography>
                <Typography component="span" sx={{ color: 'text.secondary' }}>
                    Filtering has been entirely disabled for whole web server
                </Typography>
            </AccordionSummary>
                <AccordionDetails>
                    <Typography>
                        Nunc vitae orci ultricies, auctor nunc in, volutpat nisl. Integer sit
                        amet egestas eros, vitae egestas augue. Duis vel est augue.
                    </Typography>
                </AccordionDetails>
        </Accordion>
        <Accordion expanded={
            // @ts-ignore
            expanded === 'panel4'} onChange={handleChange('panel4')}>
            <AccordionSummary
                expandIcon={<ExpandMore />}
                aria-controls="panel1bh-content"
                id="panel1bh-header"
                >
                <Typography component="span" sx={{ width: '33%', flexShrink: 0 }}>
                    manager
                </Typography>
                <Typography component="span" sx={{ color: 'text.secondary' }}>
                    Personal data
                </Typography>
            </AccordionSummary>
                <AccordionDetails>
                    <Typography>
                        Nunc vitae orci ultricies, auctor nunc in, volutpat nisl. Integer sit
                        amet egestas eros, vitae egestas augue. Duis vel est augue.
                    </Typography>
                </AccordionDetails>
        </Accordion>
        <Accordion expanded={
        // @ts-ignore
        expanded === 'panel5'} onChange={handleChange('panel5')}>
            <AccordionSummary
                expandIcon={<ExpandMore />}
                aria-controls="panel1bh-content"
                id="panel1bh-header"
                >
                <Typography component="span" sx={{ width: '33%', flexShrink: 0 }}>
                    General settings
                </Typography>
                <Typography component="span" sx={{ color: 'text.secondary' }}>
                    I am an accordion
                </Typography>
            </AccordionSummary>
                <AccordionDetails>
                    <Typography>
                        Nulla facilisi. Phasellus sollicitudin nulla et quam mattis feugiat.
                        Aliquam eget maximus est, id dignissim quam.
                    </Typography>
                </AccordionDetails>
        </Accordion>
        <Accordion expanded={
        // @ts-ignore
        expanded === 'panel6'} onChange={handleChange('pane6')}>
            <AccordionSummary
                expandIcon={<ExpandMore />}
                aria-controls="panel1bh-content"
                id="panel1bh-header"
                >
                <Typography component="span" sx={{ width: '33%', flexShrink: 0 }}>
                    user
                </Typography>
                <Typography component="span" sx={{ color: 'text.secondary' }}>
                    You are currently not an owner
                </Typography>
            </AccordionSummary>
                <AccordionDetails>
                    <Typography>
                        Donec placerat, lectus sed mattis semper, neque lectus feugiat lectus,
                        varius pulvinar diam eros in elit. Pellentesque convallis laoreet
                    </Typography>
                </AccordionDetails>
        </Accordion>
        <Accordion expanded={
        // @ts-ignore
        expanded === 'panel7'} onChange={handleChange('panel7')}>
            <AccordionSummary
                expandIcon={<ExpandMore />}
                aria-controls="panel1bh-content"
                id="panel1bh-header"
                >
                <Typography component="span" sx={{ width: '33%', flexShrink: 0 }}>
                    admine
                </Typography>
                <Typography component="span" sx={{ color: 'text.secondary' }}>
                    Filtering has been entirely disabled for whole web server
                </Typography>
            </AccordionSummary>
                <AccordionDetails>
                    <Typography>
                        Nunc vitae orci ultricies, auctor nunc in, volutpat nisl. Integer sit
                        amet egestas eros, vitae egestas augue. Duis vel est augue.
                    </Typography>
                </AccordionDetails>
        </Accordion>
        <Accordion expanded={
        // @ts-ignore
        expanded === 'panel8'} onChange={handleChange('panel8')}>
            <AccordionSummary
                expandIcon={<ExpandMore />}
                aria-controls="panel1bh-content"
                id="panel1bh-header"
                >
                <Typography component="span" sx={{ width: '33%', flexShrink: 0 }}>
                    manager
                </Typography>
                <Typography component="span" sx={{ color: 'text.secondary' }}>
                    Personal data
                </Typography>
            </AccordionSummary>
                <AccordionDetails>
                    <Typography>
                        Nunc vitae orci ultricies, auctor nunc in, volutpat nisl. Integer sit
                        amet egestas eros, vitae egestas augue. Duis vel est augue.
                    </Typography>
                </AccordionDetails>
        </Accordion>
    </Stack>
    )
}

export default Faq;
