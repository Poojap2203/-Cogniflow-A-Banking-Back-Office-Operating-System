
using System;

namespace CogniflowAPI.Models
{
    public class Reports
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Branch { get; set; }
        public string Risk { get; set; }
        public string Period { get; set; }
        public DateTime GeneratedOn { get; set; }
        public string Status { get; set; }
    }
}