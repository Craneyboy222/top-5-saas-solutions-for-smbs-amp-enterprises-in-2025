/* Constraints migration */

ALTER TABLE Users ADD CONSTRAINT chk_role CHECK (role IN ('user', 'admin'));

ALTER TABLE Reviews ADD CONSTRAINT fk_user_id FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE;
ALTER TABLE Reviews ADD CONSTRAINT fk_saas_id FOREIGN KEY (saas_id) REFERENCES SaaSSolutions(id) ON DELETE CASCADE;

ALTER TABLE Comparisons ADD CONSTRAINT fk_comparison_user_id FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE;

ALTER TABLE Feedback ADD CONSTRAINT fk_feedback_user_id FOREIGN KEY (user_id) REFERENCES Users(id) ON DELETE CASCADE;