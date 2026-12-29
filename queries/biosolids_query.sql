WITH Monthly AS (
    SELECT
        CALENDAR_MONTH AS Month,
        ROUND(SUM(ACTUAL), 1) AS Monthly_Actual
    FROM `us-dbt-mwco-datalake.PZ_FINANCE.BO_MWT_SAC_OPEX_SUMMARY_KPI_V1`
    WHERE COMPANY IN (
        'B007','B008','B012','B016','B017','B021',
        'F450','F453','G007','G008','G012','G016',
        'G017','G026','G028','X008',
        'F451','F455','F479','F454'
    )
    AND KPI_CATEGORY = 'Biosolids'
    AND YEAR = 2026
    -- AND REGION = 'MW NEW ENGLAND REGION'
    GROUP BY CALENDAR_MONTH
)

SELECT
    Month,
    Monthly_Actual,
    ROUND(
        SUM(Monthly_Actual) OVER (
            ORDER BY Month
            ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
        ),
        1
    ) AS Cumulative_Actual
FROM Monthly
ORDER BY Month;