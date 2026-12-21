create table departments (
    id bigint generated always as identity primary key,
    name text not null unique
);

create table metric_types (
    id bigint generated always as identity primary key,
    name text not null unique,
    unit text not null
);

create table data_uploads (
    id bigint generated always as identity primary key,
    file_name text not null,
    status text not null check (status in ('completed', 'partial', 'failed')),
    rows_total integer not null default 0 check (rows_total >= 0),
    records_imported integer not null default 0 check (records_imported >= 0),
    rows_rejected integer not null default 0 check (rows_rejected >= 0),
    uploaded_at timestamptz not null default now()
);

create table sustainability_records (
    id bigint generated always as identity primary key,
    metric_type_id bigint not null references metric_types (id),
    department_id bigint not null references departments (id),
    data_upload_id bigint not null references data_uploads (id),
    value numeric not null check (value >= 0),
    date date not null,
    unique (metric_type_id, department_id, date)
);

insert into metric_types (name, unit) values
    ('electricity', 'kWh'),
    ('water', 'm³'),
    ('recycling', 'kg');

insert into departments (name) values
    ('Engineering'),
    ('Computer Science'),
    ('Library'),
    ('Administration'),
    ('Student Housing'),
    ('Sports Center'),
    ('Cafeteria');
