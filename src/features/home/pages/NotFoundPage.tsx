import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import { ROUTES } from '@/shared/config/routes';
import { Navbar } from '@/shared/layout';
import { fadeUpVariants, staggerContainerVariants } from '@/shared/lib/animations';
import './NotFoundPage.css';

export const NotFoundPage: React.FC = React.memo(() => {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <Navbar />

      <main className="not-found-content">
        <motion.div
          className="not-found-hero"
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="not-found-code" variants={fadeUpVariants}>
            404
          </motion.div>

          <motion.h1 className="not-found-title" variants={fadeUpVariants}>
            Page Not Found
          </motion.h1>

          <motion.p className="not-found-desc" variants={fadeUpVariants}>
            The page you are looking for doesn&apos;t exist or may have been moved.
          </motion.p>

          <motion.div className="not-found-actions" variants={fadeUpVariants}>
            <Link to={ROUTES.HOME} className="not-found-btn not-found-btn--primary">
              <Home size={15} />
              <span>Back to Home</span>
            </Link>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="not-found-btn not-found-btn--ghost"
            >
              <ArrowLeft size={15} />
              <span>Go Back</span>
            </button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
});

NotFoundPage.displayName = 'NotFoundPage';
