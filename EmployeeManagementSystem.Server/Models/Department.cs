using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace EmployeeManagementSystem.Server.Models
{
    public class Department
    {
        [Key]
        public int DepartmentId { get; set; }

        [Required]
        [MaxLength(100)]
        public string DepartmentName { get; set; }
            = string.Empty;

        public string Description { get; set; }
            = string.Empty;

        [JsonIgnore]
        public ICollection<Employee> Employees { get; set; }
            = new List<Employee>();
    }
}