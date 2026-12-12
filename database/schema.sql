-- Pharmawala Pharmacy & Polyclinic — MySQL / MariaDB Schema
-- Stores submissions from Home Popup, Contact, Polyclinic Appointment, and Prescription forms.

CREATE DATABASE IF NOT EXISTS `pharmawala_pharmacy`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `pharmawala_pharmacy`;

CREATE TABLE IF NOT EXISTS `form_submissions` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `form_type` VARCHAR(60) NOT NULL,
  `name` VARCHAR(120) NOT NULL,
  `mobile` VARCHAR(20) NOT NULL,
  `service` VARCHAR(150) NOT NULL DEFAULT '',
  `message` TEXT NULL,
  `attachment_name` VARCHAR(255) NOT NULL DEFAULT '',
  `whatsapp_url` TEXT NOT NULL,
  `page_url` VARCHAR(255) NOT NULL DEFAULT '',
  `ip_address` VARCHAR(45) NOT NULL DEFAULT '',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_form_submissions_type` (`form_type`),
  INDEX `idx_form_submissions_mobile` (`mobile`),
  INDEX `idx_form_submissions_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
