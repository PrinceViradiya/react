import React, {Component} from "react";

class Display123 extends Component{
    constructor(props){
        super(props);
        this.state={
            currentPage: 1,  // Track current page number
            recordsPerPage: 5  // Number of records to show per page
        };
    }
    
    // Static variable with 50 records - sample data for pagination
    static records = Array.from({length: 50}, (_, index) => ({
        id: index + 1,
        name: `Record ${index + 1}`,
        description: `This is description for record ${index + 1}`
    }));
    
    // Navigate to next page
    nextPage = () => {
        const totalPages = Math.ceil(Display123.records.length / this.state.recordsPerPage);
        if(this.state.currentPage < totalPages){
            this.setState({
                currentPage: this.state.currentPage + 1
            });
        }
    };
    
    // Navigate to previous page
    previousPage = () => {
        if(this.state.currentPage > 1){
            this.setState({
                currentPage: this.state.currentPage - 1
            });
        }
    };
    
    render(){
        const {currentPage, recordsPerPage} = this.state;
        
        // Calculate total pages based on total records and records per page
        const totalPages = Math.ceil(Display123.records.length / recordsPerPage);
        
        // Calculate start and end index for current page records
        const startIndex = (currentPage - 1) * recordsPerPage;
        const endIndex = startIndex + recordsPerPage;
        
        // Get records for current page only
        const currentRecords = Display123.records.slice(startIndex, endIndex);
        
        // Check if previous button should be disabled (first page)
        const isPreviousDisabled = currentPage === 1;
        
        // Check if next button should be disabled (last page)
        const isNextDisabled = currentPage === totalPages;
        
        return(
            <div style={{padding: '20px'}}>
                <h2>Display123 - Pagination Example</h2>
                
                {/* Display current page and total pages information */}
                <div style={{marginBottom: '20px'}}>
                    <strong>Page {currentPage} of {totalPages}</strong>
                    <span style={{marginLeft: '20px'}}>
                        Total Records: {Display123.records.length}
                    </span>
                </div>
                
                {/* Display current page records */}
                <div style={{marginBottom: '20px'}}>
                    {currentRecords.map(record => (
                        <div key={record.id} style={{
                            border: '1px solid #ccc', 
                            padding: '10px', 
                            margin: '5px 0',
                            backgroundColor: '#f9f9f9'
                        }}>
                            <strong>ID: {record.id}</strong> - {record.name}
                            <br />
                            <small>{record.description}</small>
                        </div>
                    ))}
                </div>
                
                {/* Navigation buttons */}
                <div>
                    {/* Previous button - disabled on first page */}
                    <button 
                        onClick={this.previousPage}
                        disabled={isPreviousDisabled}
                        style={{
                            marginRight: '10px',
                            padding: '10px 20px',
                            backgroundColor: isPreviousDisabled ? '#ccc' : '#007bff',
                            color: isPreviousDisabled ? '#666' : 'white',
                            border: 'none',
                            cursor: isPreviousDisabled ? 'not-allowed' : 'pointer'
                        }}
                    >
                        Previous
                    </button>
                    
                    {/* Next button - disabled on last page */}
                    <button 
                        onClick={this.nextPage}
                        disabled={isNextDisabled}
                        style={{
                            padding: '10px 20px',
                            backgroundColor: isNextDisabled ? '#ccc' : '#007bff',
                            color: isNextDisabled ? '#666' : 'white',
                            border: 'none',
                            cursor: isNextDisabled ? 'not-allowed' : 'pointer'
                        }}
                    >
                        Next
                    </button>
                </div>
            </div>
        );
    }
}

export default Display123;