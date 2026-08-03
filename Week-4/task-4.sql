USE taxation_db;
SHOW TABLES;
SELECT t.taxpayer_id,i.income_source FROM Taxpayer t INNER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id;
SELECT t.taxpayer_id,c.category_name FROM Taxpayer t INNER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id INNER JOIN Income_Category c ON i.category_name=c.category_name;
SELECT i.income_source,f.year_label FROM Income_Record i INNER JOIN Financial_Year f ON i.financial_year=f.year_label;
SELECT t.taxpayer_id,t.annual_income,i.income_source FROM Taxpayer t INNER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id;
SELECT t.taxpayer_id,i.income_source,c.category_name,f.year_label FROM Taxpayer t INNER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id
INNER JOIN Income_Category c ON i.category_name=c.category_name
INNER JOIN Financial_Year f ON i.financial_year=f.year_label;
SELECT t.taxpayer_id,i.income_source,t.occupation FROM Taxpayer t INNER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id
INNER JOIN Income_Category c ON i.category_name=c.category_name WHERE c.category_name='Salary';
SELECT t.taxpayer_id,i.income_source,t.occupation FROM Taxpayer t INNER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id
INNER JOIN Income_Category c ON i.category_name=c.category_name WHERE c.category_name='Business';
SELECT t.taxpayer_id,f.start_date,f.end_date FROM Taxpayer t INNER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id
INNER JOIN Financial_Year f ON i.financial_year=f.year_label;
SELECT t.taxpayer_id,c.description FROM Taxpayer t INNER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id
INNER JOIN Income_Category c ON i.category_name=c.category_name;
SELECT t.taxpayer_id,t.pan_number,t.occupation,i.income_source,c.category_name,f.start_date,f.end_date,f.year_label FROM Taxpayer t INNER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id
INNER JOIN Income_Category c ON i.category_name=c.category_name
INNER JOIN Financial_Year f ON i.financial_year=f.year_label;
SELECT t.taxpayer_id,i.income_source FROM Taxpayer t LEFT OUTER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id;
SELECT c.category_name,i.income_source FROM Income_Record i RIGHT OUTER JOIN Income_Category c ON i.category_name=c.category_name;
SELECT t.taxpayer_id,i.income_source FROM Taxpayer t LEFT OUTER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id 
UNION 
SELECT t.taxpayer_id,i.income_source FROM Taxpayer t LEFT OUTER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id;
SELECT t.taxpayer_id,f.year_label FROM Taxpayer t CROSS JOIN Financial_Year f;
SELECT A.taxpayer_id AS Taxpayer1,
 B.taxpayer_id AS Taxpayer2,
A.occupation FROM Taxpayer A JOIN Taxpayer B
ON A.occupation=B.occupation AND A.full_name<B.full_name;
SELECT t.taxpayer_id,t.pan_number,i.income_source,c.category_name,f.year_label FROM Taxpayer t INNER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id
INNER JOIN Income_Category c ON i.category_name=c.category_name
INNER JOIN Financial_Year f ON i.financial_year=f.year_label;
SELECT t.taxpayer_id,c.category_name,c.description FROM Taxpayer t INNER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id
INNER JOIN Income_Category c ON i.category_name=c.category_name;
SELECT i.income_source,f.year_label FROM Income_Record i
INNER JOIN Financial_Year f ON i.financial_year=f.year_label;
SELECT t.taxpayer_id,c.category_name,f.year_label FROM Taxpayer t INNER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id
INNER JOIN Income_Category c ON i.category_name=c.category_name
INNER JOIN Financial_Year f ON i.financial_year=f.year_label WHERE c.category_name='Business' AND f.year_label='2025-2026';
SELECT t.taxpayer_id,t.pan_number,t.occupation,i.income_source,t.annual_income,c.category_name,c.description,f.year_label,f.start_date,f.end_date FROM Taxpayer t INNER JOIN Income_Record i ON t.taxpayer_id=i.taxpayer_id
INNER JOIN Income_Category c ON i.category_name=c.category_name
INNER JOIN Financial_Year f ON i.financial_year=f.year_label;