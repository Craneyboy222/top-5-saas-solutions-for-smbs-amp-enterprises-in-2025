/* Indexes migration */

CREATE INDEX idx_users_username ON Users(username);
CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_saasolutions_name ON SaaSSolutions(name);
CREATE INDEX idx_reviews_user_id ON Reviews(user_id);
CREATE INDEX idx_reviews_saas_id ON Reviews(saas_id);
CREATE INDEX idx_comparisons_user_id ON Comparisons(user_id);