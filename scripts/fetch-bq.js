
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const queryPath = path.join(__dirname, '../queries/biosolids_query.sql');

const outputPath = path.join(
    __dirname,
    '../test-data/biosolids_result.json'
);

// Replace this with the actual path returned by:
// (Get-Command bq).Source
const bqPath = 'C:\\Program Files (x86)\\Google\\Cloud SDK\\google-cloud-sdk\\bin\\bq.cmd';

try {
    const query = fs.readFileSync(queryPath, 'utf8');

    console.log('Executing Biosolids BigQuery query...');

    const result = execFileSync(
    'cmd.exe',
    [
        '/c',
        bqPath,
        'query',
        '--format=json',
        '--project_id=us-eng-vna-leapfocc-dev',
        '--use_legacy_sql=false'
    ],
    {
        input: query,
        encoding: 'utf8',
        maxBuffer: 10 * 1024 * 1024
    }
);

    const rows = JSON.parse(result);

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });

    fs.writeFileSync(
        outputPath,
        JSON.stringify(rows, null, 2)
    );

    console.log('Query executed successfully.');
    console.log('Monthly records:', rows.length);
    console.log('Results saved to:', outputPath);

} catch (error) {
    console.error('BigQuery query failed:', error.message);

    if (error.stderr) {
        console.error(error.stderr.toString());
    }

    process.exit(1);
}
