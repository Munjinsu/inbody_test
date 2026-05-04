import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import URL from '../constants/url';
import InBodyMain from '../pages/user/inbody/InBodyMain';
import InBodyDashboard from '../pages/user/inbody/InBodyDashboard';
import InBodyMeasureStart from '../pages/user/inbody/InBodyMeasureStart';
import InBodyMeasureProgress from '../pages/user/inbody/InBodyMeasureProgress';
import InBodyMeasureLoading  from '../pages/user/inbody/InBodyMeasureLoading';

const RootRoutes = () => {
    return (
        <Routes>
            <Route path={URL.MAIN} element={<InBodyMain />} />
            <Route path={URL.INBODY_DASHBOARD} element={<InBodyDashboard />} />
            <Route path={URL.INBODY_MEASURE_START} element={<InBodyMeasureStart />} />
            <Route path={URL.INBODY_MEASURE_PROGRESS} element={<InBodyMeasureProgress />} />
            <Route path={URL.INBODY_MEASURE_LOADING}  element={<InBodyMeasureLoading />} />
            
            <Route path="*" element={<Navigate to={URL.MAIN} replace />} />
        </Routes>
    );
};

export default RootRoutes;