provider "aws" {
  region = "us-east-1"
}

resource "aws_s3_bucket" "app_bucket" {
  bucket = "enterprise-app-bucket"
  acl    = "private"
}

resource "aws_db_instance" "app_db" {
  allocated_storage    = 20
  storage_class        = "db.t2.micro"
  engine               = "postgres"
  engine_version       = "12.4"
  instance_class       = "db.t2.micro"
  name                 = "enterpriseappdb"
  username             = "foo"
  password             = "foobarbaz"
  parameter_group_name = "default.postgres12"
}
